// app.jsx — interactive prototype with proper user journeys
// Five flows: TTE / Passenger / CRIS Admin / Counter / Logins
// Each flow lives in its own DCArtboard and manages its own state.

const { useTweaks, TweaksPanel, TweakSection, TweakRadio, TweakToggle, TweakSelect } = window;

// ─── Shared scan log (TTE flow ↔ shift summary) ──────────────────
const ScanLogCtx = React.createContext(null);
window.ScanLogCtx = ScanLogCtx;
function ScanLogProvider({ children }) {
  const [log, setLog] = React.useState([
    { t: '19:38', loc: 'A1 · seat 14', uuid: '...8a13c0', res: 'genuine' },
    { t: '19:31', loc: 'A1 · seat 12', uuid: '...441ee9', res: 'duplicate' },
    { t: '19:24', loc: 'A1 · seat 9', uuid: '...775ad2', res: 'genuine' },
    { t: '19:21', loc: 'A1 · seat 7', uuid: '...11abc4', res: 'genuine' },
    { t: '19:14', loc: 'A1 · seat 4', uuid: '...8801d3', res: 'tampered' },
    { t: '19:08', loc: 'A1 · seat 2', uuid: '...3344aa', res: 'genuine' },
    { t: '19:02', loc: 'B2 · seat 56', uuid: '...0099bf', res: 'genuine' },
    { t: '18:56', loc: 'B2 · seat 51', uuid: '...77c104', res: 'genuine' },
  ]);
  const push = (entry) => setLog(l => [{ t: entry.t || nowHM(), ...entry }, ...l]);
  return <ScanLogCtx.Provider value={{ log, push }}>{children}</ScanLogCtx.Provider>;
}
function nowHM() {
  const d = new Date();
  return `${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`;
}

// ─── TTE flow: scanner that cycles through real states ───────────
function TTEFlow() {
  const [phase, setPhase] = React.useState('login'); // login | scan | decoding | result | shift
  const [resultKind, setResultKind] = React.useState('genuine');
  const [online, setOnline] = React.useState(true);
  const ctx = React.useContext(ScanLogCtx);

  // Pre-seeded "tickets in queue" the demo will scan in sequence
  const queue = React.useRef([
    { res: 'genuine', loc: 'A1 · seat 23', uuid: '...44ab21' },
    { res: 'duplicate', loc: 'A1 · seat 24', uuid: '...4a91ee' },
    { res: 'genuine', loc: 'A1 · seat 25', uuid: '...662a31' },
    { res: 'tampered', loc: 'A1 · seat 26', uuid: '...991af3' },
    { res: 'genuine', loc: 'A1 · seat 27', uuid: '...7c33b0' },
    { res: 'expired', loc: 'A1 · seat 28', uuid: '...887a90' },
    { res: 'invalid', loc: 'A1 · seat 29', uuid: '...554cd9' },
  ]);
  const idx = React.useRef(0);

  const startScan = () => {
    if (phase !== 'scan') return;
    setPhase('decoding');
    setTimeout(() => {
      const t = queue.current[idx.current % queue.current.length];
      idx.current += 1;
      setResultKind(t.res);
      ctx.push({ loc: t.loc, uuid: t.uuid, res: t.res });
      setPhase('result');
    }, 700);
  };
  const back = () => setPhase('scan');

  return (
    <PhoneFrame>
      {phase === 'login' && (
        <Screen8aTTELogin onSignIn={() => setPhase('scan')} />
      )}
      {phase === 'scan' && (
        <Screen1TTEScan state="idle" online={online} onScan={startScan} onShift={() => setPhase('shift')} onToggleOnline={() => setOnline(o => !o)} />
      )}
      {phase === 'decoding' && (
        <Screen1TTEScan state="decoding" online={online} />
      )}
      {phase === 'result' && (
        <Screen1TTEScan state={resultKind} online={online} onContinue={back} />
      )}
      {phase === 'shift' && (
        <Screen7Shift onBack={() => setPhase('scan')} />
      )}
    </PhoneFrame>
  );
}

// ─── Passenger flow: form → result → reset ───────────────────────
function PassengerFlow() {
  const [phase, setPhase] = React.useState('entry'); // entry | form | result
  const [resultKind, setResultKind] = React.useState('genuine');
  const [code, setCode] = React.useState('7HQ3K2MP');
  const [pnr, setPnr] = React.useState('3956');
  const [error, setError] = React.useState('');

  const submit = () => {
    setError('');
    if (code.replace(/[^A-Z0-9]/gi, '').length !== 8) { setError('Enter the 8-character verification code'); return; }
    if (pnr.length !== 4 || !/^\d+$/.test(pnr)) { setError('Last 4 of PNR must be 4 digits'); return; }
    // Demo: code starts with 7 → genuine; with 8 → used; otherwise not_found
    const k = code[0] === '7' ? 'genuine' : code[0] === '8' ? 'used' : 'not_found';
    setResultKind(k);
    setPhase('result');
  };

  return (
    <BrowserFrame url="https://seal.indianrailways.gov.in/verify">
      {phase === 'entry' ? (
        <Screen8cPaxEntry onVerify={() => setPhase('form')} />
      ) : (
        <Screen5Passenger
          result={phase === 'result' ? resultKind : 'idle'}
          code={code} setCode={setCode}
          pnr={pnr} setPnr={setPnr}
          error={error}
          onSubmit={submit}
          onReset={() => { setPhase('form'); setError(''); }}
        />
      )}
    </BrowserFrame>
  );
}

// ─── CRIS flow: login → dashboard → row drawer / pattern detail ──
function CRISFlow() {
  const [phase, setPhase] = React.useState('login'); // login | dash
  const [drawer, setDrawer] = React.useState(null);  // null | { kind:'scan', row } | { kind:'pattern', p }
  const [acked, setAcked] = React.useState({});      // pattern title -> true
  return (
    <DesktopFrame title="Aonami Seal · CRIS Console" w={1440} h={900}>
      {phase === 'login' ? (
        <Screen8bAdminLogin onSignIn={() => setPhase('dash')} />
      ) : (
        <Screen4Dashboard
          onRowClick={(row) => setDrawer({ kind: 'scan', row })}
          onPatternClick={(p) => setDrawer({ kind: 'pattern', p })}
          acked={acked}
          drawer={drawer}
          onCloseDrawer={() => setDrawer(null)}
          onAck={(title) => { setAcked(a => ({ ...a, [title]: true })); setDrawer(null); }}
        />
      )}
    </DesktopFrame>
  );
}

// ─── Counter flow: ready → confirm → progressive sealing → done ──
function CounterFlow() {
  const [phase, setPhase] = React.useState('ready'); // ready | sealing | done
  const [step, setStep] = React.useState(0);
  const reset = () => { setPhase('ready'); setStep(0); };
  const confirm = () => {
    setPhase('sealing');
    setStep(0);
    let s = 0;
    const tick = () => {
      s += 1;
      setStep(s);
      if (s < 4) setTimeout(tick, 280);
      else setTimeout(() => setPhase('done'), 200);
    };
    setTimeout(tick, 200);
  };
  return (
    <DesktopFrame title="PRS-NDLS-12 · Counter Reservation Terminal" w={1280} h={1024}>
      <Screen6Counter phase={phase} step={step} onConfirm={confirm} onNext={reset} />
    </DesktopFrame>
  );
}

// ─── Top journey navigator ───────────────────────────────────────
function Nav({ active, setActive }) {
  const items = [
    { id: 'tte', label: 'TTE handheld', sub: 'Login → Scan → Shift' },
    { id: 'pax', label: 'Passenger', sub: 'Entry → Verify' },
    { id: 'cris', label: 'CRIS console', sub: 'Login → Fraud ops' },
    { id: 'counter', label: 'Counter clerk', sub: 'Issuance → Seal' },
    { id: 'detail', label: 'Ticket detail', sub: 'Read-only audit' },
    { id: 'sample', label: 'Ticket sample', sub: 'Sales asset' },
  ];
  return (
    <div style={{ position: 'fixed', top: 14, left: '50%', transform: 'translateX(-50%)', zIndex: 9999, background: 'rgba(11,31,58,.96)', backdropFilter: 'blur(14px)', borderRadius: 14, padding: 6, display: 'flex', gap: 4, boxShadow: '0 14px 40px -10px rgba(0,0,0,.35)', border: '1px solid rgba(255,255,255,.08)' }}>
      {items.map(it => (
        <button key={it.id} onClick={() => setActive(it.id)} style={{ padding: '8px 14px', borderRadius: 10, border: 'none', background: active === it.id ? 'var(--saffron)' : 'transparent', color: '#fff', cursor: 'pointer', textAlign: 'left' }}>
          <div style={{ fontSize: 12, fontWeight: 700 }}>{it.label}</div>
          <div style={{ fontSize: 9, opacity: .75 }}>{it.sub}</div>
        </button>
      ))}
    </div>
  );
}

function App() {
  const [active, setActive] = React.useState('tte');

  const [tweak, setTweak] = useTweaks(/*EDITMODE-BEGIN*/{
    "showAllStates": false
  }/*EDITMODE-END*/);

  return (
    <ScanLogProvider>
      <Nav active={active} setActive={setActive} />
      <DesignCanvas>
        {active === 'tte' && (
          <DCSection id="tte" title="TTE Handheld · Live Journey" subtitle="Sign in → Scan → Result → Mark scanned · scans accumulate in Shift Summary. Tap the saffron Scan button to advance.">
            <DCArtboard id="tte-flow" label="TTE journey" width={390} height={844}>
              <TTEFlow />
            </DCArtboard>
            {tweak.showAllStates && (
              <>
                {['idle','decoding','genuine','duplicate','tampered','invalid','expired'].map(s => (
                  <DCArtboard key={s} id={`s1-${s}`} label={`Static · ${s}`} width={390} height={844}>
                    <PhoneFrame><Screen1TTEScan state={s} online={true} /></PhoneFrame>
                  </DCArtboard>
                ))}
              </>
            )}
          </DCSection>
        )}

        {active === 'pax' && (
          <DCSection id="pax" title="Passenger Self-Check · Live Journey" subtitle="Try codes starting with 7 (genuine) · 8 (already used) · 9 (not found). Enter 4 digits for last-4 PNR.">
            <DCArtboard id="pax-flow" label="Passenger journey" width={1440} height={900}>
              <PassengerFlow />
            </DCArtboard>
          </DCSection>
        )}

        {active === 'cris' && (
          <DCSection id="cris" title="CRIS Console · Live Journey" subtitle="Sign in → Fraud Ops dashboard. Click any feed row to open the ticket drawer. Click a suspicious pattern to investigate or acknowledge.">
            <DCArtboard id="cris-flow" label="CRIS console journey" width={1440} height={900}>
              <CRISFlow />
            </DCArtboard>
          </DCSection>
        )}

        {active === 'counter' && (
          <DCSection id="counter" title="Counter Issuance · Live Journey" subtitle="Confirm a booking; the Seal layer signs, encodes, prints and verifies — under 1.3 s end-to-end. Then click Next booking to repeat.">
            <DCArtboard id="counter-flow" label="PRS clerk journey" width={1280} height={1024}>
              <CounterFlow />
            </DCArtboard>
          </DCSection>
        )}

        {active === 'detail' && (
          <DCSection id="detail" title="Ticket Detail (read-only audit)" subtitle="Reachable from a TTE Result card or a CRIS Live Feed row.">
            <DCArtboard id="s2-mobile" label="Mobile · 390" width={390} height={844}>
              <PhoneFrame><Screen2Detail /></PhoneFrame>
            </DCArtboard>
          </DCSection>
        )}

        {active === 'sample' && (
          <DCSection id="sample" title="Physical Ticket Sample (sales asset)" subtitle="Hover any spec card to highlight the corresponding security feature on the ticket.">
            <DCArtboard id="s3" label="Ticket spec sheet" width={1440} height={900}>
              <DesktopFrame title="Aonami Seal · Ticket Spec Sheet"><Screen3Ticket /></DesktopFrame>
            </DCArtboard>
          </DCSection>
        )}
      </DesignCanvas>

      <TweaksPanel title="Tweaks · Aonami Seal">
        <TweakSection title="Display">
          <TweakToggle label="TTE: also show all 7 static states" value={tweak.showAllStates} onChange={v => setTweak('showAllStates', v)} />
        </TweakSection>
        <div style={{ fontSize: 11, color: '#6B7280', padding: '4px 4px 0', lineHeight: 1.5 }}>
          Use the floating navigator at the top of the canvas to switch between the five live journeys. Each journey holds its own state — sign in, scan tickets, file incidents, investigate fraud, issue a sealed ticket.
        </div>
      </TweaksPanel>
    </ScanLogProvider>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
