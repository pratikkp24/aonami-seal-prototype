// Screen 8 — Logins (3 contexts)

function Screen8aTTELogin({ onSignIn }) {
  return (
    <div className="seal-screen" style={{ background: 'linear-gradient(180deg, #0B1F3A 0%, #061222 100%)', color: '#fff' }}>
      <div style={{ position: 'absolute', inset: 0, opacity: .15 }}>
        <svg width="100%" height="100%" viewBox="0 0 390 844" preserveAspectRatio="none">
          <defs>
            <pattern id="ttp" x="0" y="0" width="44" height="44" patternUnits="userSpaceOnUse">
              <circle cx="22" cy="22" r="14" fill="none" stroke="#fff" strokeWidth=".4" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#ttp)" />
        </svg>
      </div>
      <div style={{ position: 'absolute', inset: 0, padding: '90px 28px 28px', display: 'flex', flexDirection: 'column' }}>
        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <GovEmblem size={84} color="#fff" />
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 11, opacity: .7, letterSpacing: '.18em', fontWeight: 700, textTransform: 'uppercase' }}>Indian Railways</div>
          <div style={{ fontSize: 28, fontWeight: 800, marginTop: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
            <SealMark size={22} color="var(--saffron)" />
            Aonami Seal
          </div>
          <div style={{ fontSize: 13, opacity: .7, marginTop: 4 }}>TTE Handheld · v0.1</div>
        </div>

        <div style={{ marginTop: 36, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <FieldDark label="Employee ID (HRMS)" v="50298113" mono />
          <FieldDark label="6-digit PIN" v="••••••" mono pin />
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 14px', background: 'rgba(255,255,255,.06)', border: '1px solid rgba(255,255,255,.10)', borderRadius: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 11a4 4 0 100-8 4 4 0 000 8zm-7 9a7 7 0 1114 0"/></svg>
              <div>
                <div style={{ fontSize: 12, fontWeight: 600 }}>Use fingerprint</div>
                <div style={{ fontSize: 10, opacity: .7 }}>HRMS biometric · enabled</div>
              </div>
            </div>
            <span style={{ width: 36, height: 22, background: 'var(--saffron)', borderRadius: 99, position: 'relative' }}><span style={{ position: 'absolute', right: 2, top: 2, width: 18, height: 18, background: '#fff', borderRadius: 99 }} /></span>
          </div>
        </div>

        <div style={{ marginTop: 16, padding: 12, background: 'rgba(255,255,255,.04)', borderRadius: 10, fontSize: 11, opacity: .85, display: 'flex', alignItems: 'center', gap: 8 }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l8 4v6c0 5-3.4 9.4-8 10-4.6-.6-8-5-8-10V6l8-4z"/></svg>
          Train assignment <strong>12952 · A1+B2</strong> auto-detected from device beacon.
        </div>

        <div style={{ flex: 1 }} />
        <button onClick={onSignIn} style={{ width: '100%', height: 60, borderRadius: 14, background: 'var(--saffron)', color: '#fff', border: 'none', fontSize: 16, fontWeight: 700, marginTop: 22, cursor: 'pointer' }}>Sign in · साइन इन</button>
        <button style={{ marginTop: 10, color: 'rgba(255,255,255,.7)', background: 'transparent', border: 'none', fontSize: 12 }}>Help · सहायता</button>

        <div style={{ marginTop: 18, textAlign: 'center', fontSize: 10, opacity: .55, lineHeight: 1.6 }}>
          Authorised personnel only<br />
          Government of India · Ministry of Railways
        </div>
      </div>
    </div>
  );
}
function FieldDark({ label, v, mono, pin }) {
  return (
    <div>
      <div style={{ fontSize: 11, opacity: .7, fontWeight: 600, marginBottom: 6 }}>{label}</div>
      <div style={{ height: 52, background: 'rgba(255,255,255,.08)', border: '1px solid rgba(255,255,255,.12)', borderRadius: 10, padding: '0 14px', display: 'flex', alignItems: 'center', fontSize: pin ? 22 : 16, fontFamily: mono ? 'JetBrains Mono' : 'Inter', fontWeight: 600, letterSpacing: pin ? '.4em' : 'normal' }}>{v}</div>
    </div>
  );
}

function Screen8bAdminLogin({ onSignIn }) {
  return (
    <div style={{ width: '100%', height: '100%', background: 'linear-gradient(135deg,#F1ECE0 0%, #E8DFC8 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 40, fontFamily: 'Inter' }}>
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: .25 }}>
        <svg width="100%" height="100%">
          <defs>
            <pattern id="ap" x="0" y="0" width="48" height="48" patternUnits="userSpaceOnUse">
              <path d="M0 24 Q12 0 24 24 T48 24" fill="none" stroke="#0B1F3A" strokeWidth=".4" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#ap)" />
        </svg>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 480px', gap: 60, alignItems: 'center', maxWidth: 1100, position: 'relative' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <GovEmblem size={56} color="var(--navy)" />
            <div>
              <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: '.16em', color: 'var(--navy)' }}>INDIAN RAILWAYS</div>
              <div className="hi" style={{ fontSize: 13, color: 'var(--grey-700)' }}>भारतीय रेल</div>
            </div>
          </div>
          <h1 style={{ fontSize: 44, fontWeight: 800, letterSpacing: '-.02em', color: 'var(--navy)', margin: '24px 0 14px', lineHeight: 1.05 }}>
            Aonami&nbsp;Seal<br />
            <span style={{ color: 'var(--saffron)' }}>CRIS Console</span>
          </h1>
          <p style={{ fontSize: 16, color: 'var(--grey-700)', maxWidth: 460, lineHeight: 1.55 }}>
            Real-time fraud monitoring for cryptographically sealed PRS, UTS and IRCTC tickets across the Indian Railways network.
          </p>
          <div style={{ marginTop: 20, display: 'flex', gap: 16, fontSize: 12, color: 'var(--grey-700)' }}>
            <Chip tone="green" size="md">● 16 zones online</Chip>
            <Chip tone="navy" size="md">v0.1 · prototype</Chip>
          </div>
        </div>

        <div style={{ background: '#fff', borderRadius: 18, padding: 32, boxShadow: '0 30px 80px -30px rgba(11,31,58,.4)' }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--navy)', textTransform: 'uppercase', letterSpacing: '.12em' }}>Sign in</div>
          <div style={{ marginTop: 18, display: 'flex', flexDirection: 'column', gap: 12 }}>
            <Input2 label="Employee ID (HRMS)" v="EMP44218" mono />
            <Input2 label="Password" v="••••••••••••" />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              <Select2 label="Zone" v="Central · CR" />
              <Select2 label="Role" v="Fraud Analyst" />
            </div>
          </div>
          <button onClick={onSignIn} style={{ marginTop: 18, width: '100%', height: 52, borderRadius: 12, background: 'var(--navy)', color: '#fff', border: 'none', fontSize: 15, fontWeight: 700, cursor: 'pointer' }}>Sign in</button>
          <div style={{ marginTop: 12, fontSize: 11, color: 'var(--muted)', textAlign: 'center' }}>
            By signing in you accept the IR Information Security Policy.
          </div>
          <div style={{ marginTop: 18, paddingTop: 14, borderTop: '1px solid var(--line)', display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--muted)' }}>
            <span>Forgot password?</span>
            <span>HRMS support · 011-2338-2000</span>
          </div>
        </div>
      </div>
    </div>
  );
}
function Input2({ label, v, mono }) {
  return (
    <label style={{ display: 'block' }}>
      <div style={{ fontSize: 11, color: 'var(--muted)', fontWeight: 600 }}>{label}</div>
      <div className={mono ? 'mono' : ''} style={{ marginTop: 4, height: 46, background: 'var(--grey-50)', border: '1.5px solid var(--line)', borderRadius: 10, padding: '0 14px', display: 'flex', alignItems: 'center', fontSize: 14, fontWeight: 600 }}>{v}</div>
    </label>
  );
}
function Select2({ label, v }) {
  return (
    <label style={{ display: 'block' }}>
      <div style={{ fontSize: 11, color: 'var(--muted)', fontWeight: 600 }}>{label}</div>
      <div style={{ marginTop: 4, height: 46, background: 'var(--grey-50)', border: '1.5px solid var(--line)', borderRadius: 10, padding: '0 14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 14, fontWeight: 600 }}>{v} <span style={{ color: 'var(--muted)' }}>▾</span></div>
    </label>
  );
}

function Screen8cPaxEntry({ onVerify }) {
  return (
    <div style={{ width: '100%', height: '100%', background: 'var(--paper)', display: 'flex', flexDirection: 'column' }}>
      <div style={{ background: 'var(--navy)', color: '#fff', padding: '18px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <GovEmblem size={36} color="#fff" />
          <div>
            <div style={{ fontSize: 13, fontWeight: 800, letterSpacing: '.06em' }}>INDIAN RAILWAYS</div>
            <div className="hi" style={{ fontSize: 11, opacity: .8 }}>भारतीय रेल</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 16, fontSize: 12, color: 'rgba(255,255,255,.7)' }}>
          <span>Book a ticket</span>
          <span>PNR status</span>
          <span>Schedule</span>
          <span style={{ color: '#fff', fontWeight: 700 }}>Verify</span>
          <span>हिंदी</span>
        </div>
      </div>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 40 }}>
        <SealMark size={48} color="var(--saffron)" />
        <h1 style={{ fontSize: 44, fontWeight: 800, color: 'var(--navy)', margin: '18px 0 8px', textAlign: 'center', letterSpacing: '-.02em' }}>
          Verify a ticket
        </h1>
        <p className="hi" style={{ fontSize: 20, color: 'var(--grey-700)', margin: '0 0 22px' }}>टिकट सत्यापित करें</p>
        <p style={{ fontSize: 15, color: 'var(--grey-700)', maxWidth: 520, textAlign: 'center', lineHeight: 1.55, marginBottom: 26 }}>
          Confirm the authenticity of any printed Indian Railways ticket. No login. No personal details required.
        </p>
        <button onClick={onVerify} style={{ height: 64, padding: '0 40px', borderRadius: 14, background: 'var(--saffron)', color: '#fff', border: 'none', fontSize: 17, fontWeight: 700, letterSpacing: '.02em', boxShadow: '0 14px 36px -10px rgba(255,122,26,.6)', cursor: 'pointer' }}>
          Verify a ticket · टिकट सत्यापित करें  →
        </button>
        <div style={{ marginTop: 20, fontSize: 11, color: 'var(--muted)' }}>No registration. No payment data. Powered by Aonami Seal.</div>
      </div>
    </div>
  );
}

Object.assign(window, { Screen8aTTELogin, Screen8bAdminLogin, Screen8cPaxEntry });
