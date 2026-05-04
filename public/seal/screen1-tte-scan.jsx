// Screen 1 — TTE Scan (mobile hero, 7 states)
// State A Idle · B Decoding · C Genuine · D Duplicate · E Tampered · F Invalid · G Expired

function Screen1TTEScan({ state = 'idle', online = true, onScan, onContinue, onShift, onToggleOnline }) {
  return (
    <div className="seal-screen" style={{ background: '#000' }}>
      {state === 'idle' && <TTEIdle online={online} onScan={onScan} onShift={onShift} onToggleOnline={onToggleOnline} />}
      {state === 'decoding' && <TTEDecoding online={online} />}
      {state === 'genuine' && <TTEResultGenuine online={online} onContinue={onContinue} />}
      {state === 'duplicate' && <TTEResultDuplicate online={online} onContinue={onContinue} />}
      {state === 'tampered' && <TTEResultTampered online={online} onContinue={onContinue} />}
      {state === 'invalid' && <TTEResultInvalid online={online} onContinue={onContinue} />}
      {state === 'expired' && <TTEResultExpired online={online} onContinue={onContinue} />}
    </div>
  );
}

function TopBar({ dark = true, online = true, train = '12952', coach = 'A1', division = 'BCT', onShift, onToggleOnline }) {
  const fg = dark ? '#fff' : 'var(--ink)';
  return (
    <div style={{ position: 'absolute', top: 36, left: 0, right: 0, height: 40, padding: '0 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', zIndex: 30, color: fg }}>
      <button onClick={onShift} style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'transparent', border: 'none', color: 'inherit', cursor: onShift ? 'pointer' : 'default', padding: 0 }}>
        <div style={{ width: 24, height: 24, borderRadius: 6, background: 'rgba(255,255,255,.14)', display: 'flex', alignItems: 'center', justifyContent: 'center', backdropFilter: 'blur(8px)' }}>
          <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: '.06em' }}>RM</span>
        </div>
        <div className="mono" style={{ fontSize: 13, fontWeight: 600, letterSpacing: '.02em' }}>
          {train} · {coach}
        </div>
      </button>
      <button onClick={onToggleOnline} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 11, background: 'transparent', border: 'none', color: 'inherit', cursor: onToggleOnline ? 'pointer' : 'default', padding: 0 }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
          <span style={{ width: 6, height: 6, borderRadius: 99, background: online ? '#3DD68C' : '#9AA2AF' }} />
          {online ? 'Online' : 'Offline'}
        </span>
        <span className="mono" style={{ opacity: .8 }}>{division}</span>
      </button>
    </div>
  );
}

function TTEIdle({ online, onScan, onShift, onToggleOnline }) {
  return (
    <>
      {/* simulated camera feed */}
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 30% 20%, #2a3340 0%, #0c1117 60%, #050709 100%)' }}>
        {/* fake seat-back / ticket in hand */}
        <div style={{ position: 'absolute', left: '50%', top: '54%', transform: 'translate(-50%,-50%) rotate(-6deg)', width: 230, height: 140, background: 'linear-gradient(180deg,#f6f1e6 0%,#ece4d2 100%)', borderRadius: 4, boxShadow: '0 20px 40px -10px rgba(0,0,0,.6)' }}>
          <div style={{ padding: 10, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div className="mono" style={{ fontSize: 7, color: '#3a3326', lineHeight: 1.3 }}>
              <div style={{ fontWeight: 700 }}>PNR 8421703956</div>
              <div>12952 · A1 / 23</div>
              <div>CSMT → NDLS</div>
            </div>
            <div style={{ background: '#fff', padding: 3, borderRadius: 2 }}>
              <QRGlyph size={48} color="#1a1410" seed={11} />
            </div>
          </div>
        </div>
      </div>
      <TopBar online={online} onShift={onShift} onToggleOnline={onToggleOnline} />
      {/* QR reticle */}
      <div style={{ position: 'absolute', left: '50%', top: '46%', transform: 'translate(-50%,-50%)', width: 240, height: 240, pointerEvents: 'none' }}>
        {[
          { k: 'tl', s: { top: 0, left: 0, borderTop: '3px solid #FF7A1A', borderLeft: '3px solid #FF7A1A' } },
          { k: 'tr', s: { top: 0, right: 0, borderTop: '3px solid #FF7A1A', borderRight: '3px solid #FF7A1A' } },
          { k: 'bl', s: { bottom: 0, left: 0, borderBottom: '3px solid #FF7A1A', borderLeft: '3px solid #FF7A1A' } },
          { k: 'br', s: { bottom: 0, right: 0, borderBottom: '3px solid #FF7A1A', borderRight: '3px solid #FF7A1A' } },
        ].map(({ k, s }) => (
          <div key={k} style={{ position: 'absolute', width: 28, height: 28, ...s }} />
        ))}
        {/* sweeping line */}
        <div style={{ position: 'absolute', left: 6, right: 6, top: '50%', height: 1, background: 'linear-gradient(90deg, transparent, rgba(255,122,26,.9), transparent)', boxShadow: '0 0 12px rgba(255,122,26,.7)' }} />
      </div>
      {/* hint */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 360, textAlign: 'center', color: 'rgba(255,255,255,.85)', fontSize: 13 }}>
        Align QR within the frame
        <div className="hi" style={{ fontSize: 11, opacity: .65, marginTop: 2 }}>QR को फ्रेम में रखें</div>
      </div>
      {/* manual entry */}
      <button style={{ position: 'absolute', left: '50%', bottom: 168, transform: 'translateX(-50%)', background: 'rgba(255,255,255,.10)', border: '1px solid rgba(255,255,255,.25)', color: '#fff', padding: '9px 14px', borderRadius: 99, fontSize: 12, fontWeight: 500, backdropFilter: 'blur(8px)', cursor: 'pointer' }}>
          Enter code manually · कोड दर्ज करें
      </button>
      {/* primary scan button */}
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: '14px 16px 28px', background: 'linear-gradient(180deg, transparent 0%, rgba(0,0,0,.55) 60%)' }}>
        <button onClick={onScan} style={{ width: '100%', height: 64, borderRadius: 18, background: 'var(--saffron)', color: '#fff', border: 'none', fontSize: 17, fontWeight: 700, letterSpacing: '.02em', boxShadow: '0 10px 24px -8px rgba(255,122,26,.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, cursor: 'pointer' }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2"><path d="M3 7V5a2 2 0 012-2h2M21 7V5a2 2 0 00-2-2h-2M3 17v2a2 2 0 002 2h2M21 17v2a2 2 0 01-2 2h-2M7 12h10"/></svg>
          Scan · स्कैन करें
        </button>
        <div style={{ textAlign: 'center', color: 'rgba(255,255,255,.55)', fontSize: 10, marginTop: 8 }}>Auto-detects QR in frame</div>
      </div>
    </>
  );
}

function TTEDecoding({ online }) {
  return (
    <>
      <div style={{ position: 'absolute', inset: 0, background: '#0c1117' }}>
        <div style={{ position: 'absolute', left: '50%', top: '46%', transform: 'translate(-50%,-50%) rotate(-6deg)', width: 230, height: 140, background: '#ece4d2', borderRadius: 4, opacity: .7, filter: 'blur(0.4px)' }}>
          <div style={{ padding: 10, display: 'flex', justifyContent: 'flex-end' }}>
            <div style={{ background: '#fff', padding: 3 }}><QRGlyph size={48} color="#1a1410" seed={11} /></div>
          </div>
        </div>
      </div>
      <TopBar online={online} />
      <div style={{ position: 'absolute', top: 90, left: 16, right: 16, padding: '10px 12px', background: 'rgba(11,31,58,.85)', border: '1px solid rgba(255,255,255,.12)', borderRadius: 10, color: '#fff', fontSize: 12, display: 'flex', alignItems: 'center', gap: 10, backdropFilter: 'blur(10px)' }}>
        <SealMark size={16} color="#FF7A1A" />
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 600 }}>Verifying signature offline</div>
          <div className="hi" style={{ fontSize: 10, opacity: .8 }}>हस्ताक्षर सत्यापित कर रहे हैं</div>
        </div>
        <span className="mono" style={{ fontSize: 10, opacity: .7 }}>Ed25519</span>
      </div>
    </>
  );
}

// Shared bits for result screens
function ResultIcon({ kind }) {
  const stroke = kind === 'expired' ? '#0E1620' : '#fff';
  if (kind === 'genuine') return (
    <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M8 12.5L11 15.5L16 9.5" /></svg>
  );
  if (kind === 'duplicate') return (
    <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2.4" strokeLinecap="round"><circle cx="12" cy="12" r="10" /><path d="M8 8l8 8M16 8l-8 8" /></svg>
  );
  if (kind === 'tampered') return (
    <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2 L22 20 L2 20 Z" /><path d="M12 9v5M12 17v.5" /></svg>
  );
  if (kind === 'invalid') return (
    <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2.4" strokeLinecap="round"><circle cx="12" cy="12" r="10" /><path d="M12 7v5" /><circle cx="12" cy="16" r="0.6" fill={stroke} /></svg>
  );
  if (kind === 'expired') return (
    <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2.4" strokeLinecap="round"><circle cx="12" cy="12" r="10" /><path d="M12 7v5l3 2" /></svg>
  );
}

function ResultHeader({ english, hindi, kind, online }) {
  const onDark = kind !== 'expired';
  return (
    <div style={{ paddingTop: 56, paddingLeft: 24, paddingRight: 24 }}>
      <TopBar online={online} dark={onDark} />
      <div style={{ marginTop: 56 }}>
        <ResultIcon kind={kind} />
        <div style={{ marginTop: 18, fontSize: 56, fontWeight: 800, letterSpacing: '-.02em', lineHeight: 1 }}>{english}</div>
        <div className="hi" style={{ marginTop: 8, fontSize: 28, fontWeight: 600, opacity: .85 }}>{hindi}</div>
      </div>
    </div>
  );
}

function PassengerCard({ kind, scanInfo, prevScan }) {
  const onDark = kind !== 'expired';
  return (
    <div style={{ margin: '24px 16px 0', background: onDark ? '#fff' : 'rgba(0,0,0,.06)', color: 'var(--ink)', borderRadius: 16, padding: 16, boxShadow: onDark ? '0 10px 30px -10px rgba(0,0,0,.25)' : 'none' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
        <div>
          <div style={{ fontSize: 11, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '.08em', fontWeight: 600 }}>Passenger</div>
          <div style={{ fontSize: 17, fontWeight: 700, marginTop: 2 }}>{MOCK.passenger.name}</div>
          <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 1 }}>{MOCK.passenger.age} · {MOCK.passenger.gender} · Aadhaar verified ✓</div>
        </div>
        <div className="mono" style={{ fontSize: 11, color: 'var(--muted)', textAlign: 'right' }}>
          PNR<br /><span style={{ color: 'var(--ink)', fontWeight: 600 }}>{MOCK.booking.pnr}</span>
        </div>
      </div>
      <div style={{ height: 1, background: 'var(--line)', margin: '12px -16px 12px' }} />
      <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr auto', gap: 12, alignItems: 'center' }}>
        <div className="mono" style={{ fontSize: 18, fontWeight: 700 }}>{MOCK.journey.fromCode}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--muted)' }}>
          <span style={{ flex: 1, height: 1, background: 'var(--line)' }} />
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2 L4 14 L11 14 L11 22 L20 10 L13 10 L13 2 Z" /></svg>
          <span style={{ flex: 1, height: 1, background: 'var(--line)' }} />
        </div>
        <div className="mono" style={{ fontSize: 18, fontWeight: 700 }}>{MOCK.journey.toCode}</div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4, fontSize: 11, color: 'var(--muted)' }}>
        <span>{MOCK.journey.fromName}</span>
        <span>{MOCK.journey.toName}</span>
      </div>
      <div style={{ height: 1, background: 'var(--line)', margin: '12px -16px 12px' }} />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
        <Field label="Train" value={`${MOCK.journey.train}`} mono />
        <Field label="Coach · Berth" value={`${MOCK.journey.coach} · ${MOCK.journey.berth}`} mono />
        <Field label="Class" value={MOCK.journey.cls} mono />
      </div>
      <div style={{ marginTop: 10, fontSize: 11, color: 'var(--muted)', display: 'flex', justifyContent: 'space-between' }}>
        <span>{MOCK.journey.date} · dep {MOCK.journey.depart}</span>
        <span className="mono">UUID {MOCK.booking.uuidShort}</span>
      </div>
      {prevScan && (
        <div style={{ marginTop: 12, padding: 10, background: 'rgba(200,16,46,.08)', borderRadius: 10, fontSize: 11, color: 'var(--ink)' }}>
          <div style={{ fontWeight: 600, color: '#9E0B23', marginBottom: 2 }}>Previously scanned</div>
          {prevScan}
        </div>
      )}
    </div>
  );
}

function Field({ label, value, mono }) {
  return (
    <div>
      <div style={{ fontSize: 9, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '.08em', fontWeight: 600 }}>{label}</div>
      <div className={mono ? 'mono' : ''} style={{ fontSize: 13, fontWeight: 600, marginTop: 2 }}>{value}</div>
    </div>
  );
}

function BottomActions({ kind, primary, secondary, hint, onPrimary, onSecondary }) {
  const onDark = kind !== 'expired';
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: '14px 16px 28px', display: 'flex', flexDirection: 'column', gap: 8 }}>
      {hint && <div style={{ textAlign: 'center', fontSize: 11, opacity: .8, marginBottom: 4 }}>{hint}</div>}
      <button onClick={onPrimary} style={{ height: 56, borderRadius: 14, background: onDark ? '#fff' : '#0E1620', color: onDark ? 'var(--ink)' : '#fff', border: 'none', fontSize: 15, fontWeight: 700, cursor: 'pointer' }}>{primary}</button>
      {secondary && (
        <button onClick={onSecondary} style={{ height: 48, borderRadius: 14, background: 'transparent', color: onDark ? '#fff' : 'var(--ink)', border: `1px solid ${onDark ? 'rgba(255,255,255,.4)' : 'rgba(0,0,0,.25)'}`, fontSize: 14, fontWeight: 600, cursor: 'pointer' }}>{secondary}</button>
      )}
    </div>
  );
}

function TTEResultGenuine({ online, onContinue }) {
  return (
    <div className="bg-genuine" style={{ position: 'absolute', inset: 0 }}>
      <ResultHeader english="GENUINE" hindi="प्रामाणिक" kind="genuine" online={online} />
      <div style={{ position: 'absolute', top: 24, right: 24, display: 'flex', gap: 6 }}>
        <Chip tone="onDark" size="sm">✓ Ed25519</Chip>
        <Chip tone="onDark" size="sm">First scan</Chip>
      </div>
      <PassengerCard kind="genuine" />
      <BottomActions kind="genuine" primary="Mark as scanned · अंकित करें" secondary="Show details" hint="Auto-marks in 1.5s · tap to override" onPrimary={onContinue} onSecondary={onContinue} />
    </div>
  );
}

function TTEResultDuplicate({ online, onContinue }) {
  return (
    <div className="bg-duplicate" style={{ position: 'absolute', inset: 0 }}>
      <ResultHeader english="DUPLICATE" hindi="डुप्लीकेट" kind="duplicate" online={online} />
      <div style={{ padding: '8px 24px 0', fontSize: 13, opacity: .92 }}>
        Already scanned 38 minutes ago by TTE 50298113 · Coach B2
      </div>
      <PassengerCard kind="duplicate" prevScan={'04 May 2026 · 19:04 · Coach B2 · TTE 50298113 · Near Surat'} />
      <BottomActions kind="duplicate" primary="Escalate · दर्ज करें" secondary="Continue · आगे बढ़ें" onPrimary={onContinue} onSecondary={onContinue} />
    </div>
  );
}

function TTEResultTampered({ online, onContinue }) {
  return (
    <div className="bg-tampered" style={{ position: 'absolute', inset: 0 }}>
      <ResultHeader english="TAMPERED" hindi="छेड़छाड़" kind="tampered" online={online} />
      <div style={{ padding: '12px 24px 0', fontSize: 13, opacity: .95, lineHeight: 1.45 }}>
        Cryptographic signature does not match Indian Railways public key. Passenger details suppressed — payload cannot be trusted.
      </div>
      <div style={{ margin: '20px 16px 0', padding: 16, background: 'rgba(255,255,255,.10)', border: '1px solid rgba(255,255,255,.18)', borderRadius: 14, color: '#fff' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
          <SealMark size={14} />
          <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase' }}>Signature check</span>
        </div>
        <div style={{ display: 'grid', gap: 6, fontSize: 12 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{ opacity: .8 }}>Algorithm</span><span className="mono">Ed25519</span></div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{ opacity: .8 }}>Public key</span><span className="mono">IR pubkey v3 · cached</span></div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{ opacity: .8 }}>Result</span><span style={{ fontWeight: 700 }}>✗ Verification failed</span></div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{ opacity: .8 }}>QR payload</span><span className="mono" style={{ fontSize: 10, opacity: .7 }}>248 bytes · malformed sig</span></div>
        </div>
      </div>
      <BottomActions kind="tampered" primary="Confiscate & escalate · जब्त करें" secondary="Continue" onPrimary={onContinue} onSecondary={onContinue} />
    </div>
  );
}

function TTEResultInvalid({ online, onContinue }) {
  return (
    <div className="bg-invalid" style={{ position: 'absolute', inset: 0 }}>
      <ResultHeader english="NOT VALID" hindi="अमान्य" kind="invalid" online={online} />
      <div style={{ padding: '12px 24px 0', fontSize: 13, opacity: .9, lineHeight: 1.45 }}>
        QR code is not a Seal-issued ticket. May be a non-railway QR or a malformed code.
      </div>
      <div style={{ margin: '20px 16px 0', padding: 14, background: 'rgba(255,255,255,.06)', border: '1px solid rgba(255,255,255,.12)', borderRadius: 12, fontSize: 12, color: 'rgba(255,255,255,.85)' }}>
        <div style={{ fontWeight: 600, color: '#fff', marginBottom: 6 }}>Possible causes</div>
        <ul style={{ margin: 0, paddingLeft: 16, lineHeight: 1.7 }}>
          <li>QR points to a non-IR URL or product</li>
          <li>Code printed before Seal was deployed</li>
          <li>QR damaged or partially scanned</li>
        </ul>
      </div>
      <BottomActions kind="invalid" primary="Manual entry · हस्तचालित प्रविष्टि" secondary="Continue" onPrimary={onContinue} onSecondary={onContinue} />
    </div>
  );
}

function TTEResultExpired({ online, onContinue }) {
  return (
    <div className="bg-expired" style={{ position: 'absolute', inset: 0 }}>
      <ResultHeader english="EXPIRED" hindi="समाप्त" kind="expired" online={online} />
      <div style={{ padding: '12px 24px 0', fontSize: 13, color: '#0E1620', opacity: .85 }}>
        Ticket signature is genuine, but journey date was <strong>22 Apr 2026</strong> (12 days ago).
      </div>
      <PassengerCard kind="expired" />
      <BottomActions kind="expired" primary="Escalate · दर्ज करें" secondary="Continue" onPrimary={onContinue} onSecondary={onContinue} />
    </div>
  );
}

Object.assign(window, { Screen1TTEScan });
