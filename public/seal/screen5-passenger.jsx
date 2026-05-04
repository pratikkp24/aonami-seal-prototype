// Screen 5 — Passenger Self-Check (public web)
function Screen5Passenger({ result = 'idle', code, setCode, pnr, setPnr, error, onSubmit, onReset }) {
  return (
    <div style={{ width: '100%', height: '100%', background: 'var(--paper)', display: 'flex', flexDirection: 'column', overflow: 'auto', fontFamily: 'Inter' }}>
      <PaxHeader />
      <main style={{ flex: 1, padding: '32px 24px 60px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{ maxWidth: 720, width: '100%' }}>
          <div style={{ textAlign: 'center', marginBottom: 28 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '6px 14px', background: 'rgba(11,31,58,.06)', borderRadius: 99, fontSize: 12, color: 'var(--navy)', fontWeight: 600 }}>
              <SealMark size={14} color="var(--saffron)" />
              Aonami Seal · Ticket Verification
            </div>
            <h1 style={{ fontSize: 38, fontWeight: 800, letterSpacing: '-.02em', margin: '14px 0 8px', color: 'var(--navy)' }}>
              Verify a printed Indian Railways ticket
            </h1>
            <p className="hi" style={{ fontSize: 18, color: 'var(--grey-700)', margin: 0 }}>
              भारतीय रेल टिकट की प्रामाणिकता जाँचें
            </p>
          </div>

          {result === 'idle' ? <PaxForm code={code} setCode={setCode} pnr={pnr} setPnr={setPnr} error={error} onSubmit={onSubmit} /> : <PaxResult kind={result} onReset={onReset} />}

          <div style={{ marginTop: 32, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <FAQ q="Where is the verification code?" a="Look directly below the QR code on your ticket. It's an 8-character code in monospace, e.g. 7HQ3-K2MP." />
            <FAQ q="Privacy: what is shown?" a="Train, date, source → destination, class. Never the passenger name, phone, email, Aadhaar, or full PNR." />
            <FAQ q="Code or PNR not readable?" a="If your ticket is damaged, contact the issuing counter or write to fraud@cris.gov.in with photos of both sides." />
            <FAQ q="I think someone sold me a fake." a="Contact GRP at 1512 immediately. Keep the ticket. Forward photos to fraud@cris.gov.in. Do not travel on a fake ticket." />
          </div>
        </div>
      </main>
      <PaxFooter />
    </div>
  );
}

function PaxHeader() {
  return (
    <header style={{ background: '#fff', borderBottom: '1px solid var(--line)', padding: '16px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <GovEmblem size={48} color="var(--navy)" />
        <div style={{ lineHeight: 1.2 }}>
          <div style={{ fontSize: 16, fontWeight: 800, color: 'var(--navy)', letterSpacing: '.04em' }}>INDIAN RAILWAYS</div>
          <div className="hi" style={{ fontSize: 13, fontWeight: 500, color: 'var(--grey-700)' }}>भारतीय रेल · Government of India</div>
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
        <a style={{ fontSize: 13, color: 'var(--grey-700)', fontWeight: 500 }}>Helplines</a>
        <a style={{ fontSize: 13, color: 'var(--grey-700)', fontWeight: 500 }}>About Seal</a>
        <a style={{ fontSize: 13, color: 'var(--grey-700)', fontWeight: 500 }}>हिंदी</a>
        <button style={{ padding: '8px 14px', borderRadius: 8, background: 'var(--navy)', color: '#fff', border: 'none', fontSize: 12, fontWeight: 600 }}>Open IRCTC</button>
      </div>
    </header>
  );
}

function PaxForm({ code, setCode, pnr, setPnr, error, onSubmit }) {
  return (
    <div style={{ background: '#fff', border: '1px solid var(--line)', borderRadius: 16, padding: 28, boxShadow: '0 30px 60px -30px rgba(11,31,58,.18)' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 14 }}>
        <Input label="Verification code" sub="8 characters · printed below the QR" v={code} setV={setCode} mono big />
        <Input label="Last 4 of PNR" sub="numeric only" v={pnr} setV={setPnr} mono big maxLength={4} />
      </div>
      {error && <div style={{ marginTop: 12, padding: '10px 12px', background: 'rgba(200,16,46,.08)', border: '1px solid rgba(200,16,46,.25)', borderRadius: 8, fontSize: 13, color: 'var(--red-2)', fontWeight: 600 }}>{error}</div>}
      <button onClick={onSubmit} style={{ marginTop: 18, width: '100%', height: 60, borderRadius: 12, background: 'var(--saffron)', color: '#fff', border: 'none', fontSize: 17, fontWeight: 700, letterSpacing: '.02em', boxShadow: '0 10px 24px -8px rgba(255,122,26,.5)', cursor: 'pointer' }}>
        Verify · सत्यापित करें
      </button>
      <p style={{ marginTop: 14, fontSize: 12, color: 'var(--grey-500)', lineHeight: 1.55, textAlign: 'center' }}>
        Try codes starting with <strong>7</strong> (genuine), <strong>8</strong> (already used), or anything else (not found). PNR last-4 must be 4 digits.
      </p>
    </div>
  );
}
function Input({ label, sub, v, setV, mono, big, maxLength }) {
  return (
    <label style={{ display: 'block' }}>
      <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--navy)' }}>{label}</div>
      <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 1 }}>{sub}</div>
      <input value={v} onChange={e => setV && setV(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ''))} maxLength={maxLength} className={mono ? 'mono' : ''} style={{ marginTop: 8, width: '100%', height: big ? 56 : 44, padding: '0 14px', borderRadius: 10, border: '1.5px solid var(--line)', background: 'var(--grey-50)', fontSize: big ? 18 : 14, fontWeight: 600, letterSpacing: mono ? '.06em' : 'normal', textTransform: mono ? 'uppercase' : 'none', outline: 'none' }} />
    </label>
  );
}

function PaxResult({ kind, onReset }) {
  const reset = (
    <button onClick={onReset} style={{ marginTop: 18, padding: '10px 20px', borderRadius: 10, background: 'var(--navy)', color: '#fff', border: 'none', fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>
      ← Verify another ticket
    </button>
  );
  if (kind === 'genuine') {
    return (
      <ResultCard tone="green" icon="check" big="Genuine ticket. Not yet used." hi="प्रामाणिक टिकट · अब तक स्कैन नहीं हुआ">
        <ResultGrid />
        <p style={{ marginTop: 14, fontSize: 13, color: 'var(--grey-700)' }}>This ticket carries a valid Indian Railways cryptographic signature and has not yet been scanned at a TTE / gate.</p>
        {reset}
      </ResultCard>
    );
  }
  if (kind === 'used') {
    return (
      <ResultCard tone="amber" icon="warn" big="Genuine ticket — already scanned." hi="यह टिकट पहले ही स्कैन हो चुका है">
        <ResultGrid />
        <div style={{ marginTop: 14, padding: 12, background: 'rgba(229,161,0,.12)', borderRadius: 8, fontSize: 13, color: '#7A5300' }}>
          <strong>Already scanned by TTE on 04 May 2026 · 19:42 · A1 coach.</strong> If you bought this ticket and have not travelled, this may be a duplicate. Contact GRP at the boarding station immediately.
        </div>
        {reset}
      </ResultCard>
    );
  }
  return (
    <ResultCard tone="red" icon="cross" big="We could not verify this ticket." hi="हम यह टिकट सत्यापित नहीं कर सके">
      <p style={{ fontSize: 14, color: 'var(--grey-700)', lineHeight: 1.6 }}>The verification code may be mistyped, or the ticket may be counterfeit / tampered.</p>
      <ul style={{ fontSize: 13, color: 'var(--grey-700)', lineHeight: 1.7, paddingLeft: 18, marginTop: 6 }}>
        <li>Re-check the 8-character code below the QR.</li>
        <li>Confirm the last 4 of PNR (10-digit).</li>
        <li>If you believe this is counterfeit: <strong>GRP 1512 · RPF 182</strong>. Forward photos to fraud@cris.gov.in.</li>
      </ul>
      {reset}
    </ResultCard>
  );
}
function ResultCard({ tone, icon, big, hi, children }) {
  const tones = { green: { bg: '#EAF6F0', bd: '#1F7A4D', ic: '#1F7A4D' }, amber: { bg: '#FBF3DC', bd: '#E5A100', ic: '#7A5300' }, red: { bg: '#FBE8EC', bd: '#C8102E', ic: '#C8102E' } };
  const t = tones[tone];
  const Icon = () => icon === 'check' ? (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke={t.ic} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 12.5L11 15.5L16 9.5"/></svg>
  ) : icon === 'warn' ? (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke={t.ic} strokeWidth="2.6" strokeLinecap="round"><path d="M12 2 L22 20 L2 20 Z" /><path d="M12 9v5M12 17v.5"/></svg>
  ) : (
    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke={t.ic} strokeWidth="2.6" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><path d="M8 8l8 8M16 8l-8 8"/></svg>
  );
  return (
    <div style={{ background: '#fff', border: `2px solid ${t.bd}`, borderRadius: 16, padding: 28 }}>
      <div style={{ background: t.bg, padding: 18, borderRadius: 12, display: 'flex', gap: 16, alignItems: 'flex-start' }}>
        <Icon />
        <div>
          <div style={{ fontSize: 22, fontWeight: 800, color: t.ic }}>{big}</div>
          <div className="hi" style={{ fontSize: 15, color: t.ic, opacity: .82, marginTop: 2 }}>{hi}</div>
        </div>
      </div>
      <div style={{ marginTop: 16 }}>{children}</div>
    </div>
  );
}
function ResultGrid() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12 }}>
      {[
        ['Train', '12952'], ['Date', '04 May 2026'], ['From → To', 'CSMT → NDLS'], ['Class', '2A'],
      ].map(([k, v]) => (
        <div key={k} style={{ padding: 10, background: 'var(--grey-50)', borderRadius: 8 }}>
          <div style={{ fontSize: 10, color: 'var(--muted)', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '.08em' }}>{k}</div>
          <div className="mono" style={{ fontSize: 14, fontWeight: 700, marginTop: 3 }}>{v}</div>
        </div>
      ))}
    </div>
  );
}
function FAQ({ q, a }) {
  return (
    <div style={{ padding: 16, background: '#fff', border: '1px solid var(--line)', borderRadius: 12 }}>
      <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--navy)' }}>{q}</div>
      <div style={{ fontSize: 13, color: 'var(--grey-700)', marginTop: 6, lineHeight: 1.55 }}>{a}</div>
    </div>
  );
}
function PaxFooter() {
  return (
    <footer style={{ background: 'var(--navy)', color: '#fff', padding: '22px 32px', flex: '0 0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 14 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <GovEmblem size={36} color="#fff" />
          <div>
            <div style={{ fontSize: 13, fontWeight: 700 }}>Government of India · Ministry of Railways</div>
            <div style={{ fontSize: 11, opacity: .7 }}>Powered by Aonami Seal · v0.1</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 18, fontSize: 12 }}>
          <span><strong>GRP</strong> 1512</span>
          <span><strong>RPF</strong> 182</span>
          <span><strong>Madad</strong> 139</span>
          <span><strong>IRCTC Care</strong> 14646</span>
        </div>
      </div>
    </footer>
  );
}

Object.assign(window, { Screen5Passenger });
