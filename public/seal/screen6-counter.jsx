// Screen 6 — Counter Issuance (PRS/UTS terminal, 1280×1024)
function Screen6Counter({ phase = 'ready', step = 0, onConfirm, onNext }) {
  const sealing = phase === 'sealing';
  const done = phase === 'done';
  const elapsed = done ? '1.21 s' : sealing ? `${(step * 0.30).toFixed(2)} s` : '—';
  return (
    <div style={{ width: '100%', height: '100%', background: '#0E1620', color: '#D7DEE8', display: 'flex', flexDirection: 'column', overflow: 'hidden', fontFamily: 'Inter', fontSize: 13 }}>
      {/* terminal header — schematic of "existing" PRS UI */}
      <div style={{ height: 32, background: '#000', borderBottom: '1px solid #1d2735', padding: '0 14px', display: 'flex', alignItems: 'center', gap: 14, flex: '0 0 auto' }}>
        <span style={{ fontSize: 11, fontWeight: 700, color: '#9AA2AF', letterSpacing: '.12em' }}>PRS RESERVATION TERMINAL · NDLS-12 · CLERK EMP50298444 · 04-MAY-26 11:42</span>
        <span style={{ flex: 1 }} />
        <span style={{ fontSize: 10, color: '#3DD68C' }}>● PRS LINK OK</span>
        <span style={{ fontSize: 10, color: '#3DD68C' }}>● SEAL SVC OK</span>
        <span style={{ fontSize: 10, color: '#3DD68C' }}>● PRINTER OK</span>
      </div>

      <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '220px 1fr', overflow: 'hidden' }}>
        {/* Clerk's "today" rail */}
        <div style={{ background: '#0a121c', borderRight: '1px solid #1d2735', padding: 16 }}>
          <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '.12em', color: '#6B7280', textTransform: 'uppercase' }}>Today · Counter 12</div>
          <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 12 }}>
            <ClerkStat label="Tickets issued" v="217" />
            <ClerkStat label="Sealing failures" v="0" tone="ok" />
            <ClerkStat label="Avg seal time" v="0.84 s" sub="target < 2 s" />
            <ClerkStat label="Stock remaining" v="38%" sub="2.4k tickets · roll #2/3" tone="warn" />
          </div>
          <div style={{ marginTop: 24, padding: 12, background: '#0E1A28', border: '1px solid #1d2735', borderRadius: 8, fontSize: 11, color: '#9AA2AF', lineHeight: 1.5 }}>
            <SealMark size={12} color="#FF7A1A" /> Seal layer is invisible to clerk workflow. Booking keystrokes unchanged.
          </div>
        </div>

        {/* Main */}
        <div style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          {/* Booking summary card (pretending the rest of the legacy UI is up here) */}
          <div style={{ flex: 1, padding: 24, display: 'flex', flexDirection: 'column', overflow: 'auto' }}>
            <div style={{ fontSize: 11, color: '#6B7280', textTransform: 'uppercase', letterSpacing: '.1em', fontWeight: 700 }}>Step 4 of 4 · Confirm & print</div>
            <div style={{ marginTop: 14, padding: 22, background: '#16202E', border: '1px solid #243042', borderRadius: 12 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr', gap: 22 }}>
                <div>
                  <Lab v="Train" />
                  <div className="mono" style={{ fontSize: 22, fontWeight: 700, color: '#fff' }}>12952 · Mumbai Rajdhani</div>
                  <div style={{ fontSize: 12, color: '#9AA2AF', marginTop: 4 }}>04-MAY-2026 · dep 17:00 · arr 08:35 +1d</div>
                  <div style={{ marginTop: 14, display: 'flex', gap: 22 }}>
                    <div><Lab v="From" /><div className="mono" style={{ fontSize: 18, fontWeight: 700, color: '#fff' }}>CSMT</div></div>
                    <div style={{ alignSelf: 'flex-end', color: '#6B7280' }}>→</div>
                    <div><Lab v="To" /><div className="mono" style={{ fontSize: 18, fontWeight: 700, color: '#fff' }}>NDLS</div></div>
                    <div><Lab v="Class" /><div className="mono" style={{ fontSize: 16, fontWeight: 700, color: '#fff' }}>2A · A1 / 23 LB</div></div>
                  </div>
                </div>
                <div>
                  <Lab v="Passenger" />
                  <div style={{ fontSize: 14, fontWeight: 700, color: '#fff' }}>RAVINDRA S. PATIL</div>
                  <div style={{ fontSize: 12, color: '#9AA2AF' }}>41 · M · Aadhaar verified</div>
                  <div style={{ marginTop: 14 }}>
                    <Lab v="Quota" />
                    <div style={{ fontSize: 13, fontWeight: 600, color: '#fff' }}>GENERAL</div>
                  </div>
                </div>
                <div>
                  <Lab v="Fare" />
                  <div className="mono" style={{ fontSize: 26, fontWeight: 700, color: '#fff' }}>₹3,245.00</div>
                  <div style={{ fontSize: 12, color: '#9AA2AF', marginTop: 4 }}>Cash · counter</div>
                </div>
              </div>
            </div>

            <div style={{ flex: 1 }} />

            {/* Confirm button — appears in ready state */}
            {phase === 'ready' && (
              <div style={{ marginTop: 22, display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
                <button style={{ height: 52, padding: '0 22px', borderRadius: 10, background: 'transparent', color: '#9AA2AF', border: '1px solid #2c3a50', fontWeight: 600, fontSize: 13, cursor: 'pointer' }}>Modify booking</button>
                <button onClick={onConfirm} style={{ height: 52, padding: '0 28px', borderRadius: 10, background: 'var(--saffron)', color: '#fff', border: 'none', fontWeight: 700, fontSize: 15, letterSpacing: '.02em', cursor: 'pointer', boxShadow: '0 12px 28px -12px rgba(255,122,26,.7)' }}>Confirm & print · पुष्टि करें ↵</button>
              </div>
            )}

            {/* Sealing & printing strip — bottom 1/3 overlay */}
            {(sealing || done) && (
            <div style={{ marginTop: 22, padding: 20, background: 'linear-gradient(180deg,#0E1A28 0%, #15263A 100%)', border: '1px solid #243042', borderRadius: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <SealMark size={20} color="#FF7A1A" />
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 700, color: '#fff' }}>Sealing & printing</div>
                    <div style={{ fontSize: 11, color: '#9AA2AF' }}>Total elapsed <span className="mono" style={{ color: '#3DD68C' }}>{elapsed}</span> · target &lt; 2 s</div>
                  </div>
                </div>
                <Chip tone={done ? 'green' : 'navy'} size="md">{done ? '✓ Seal complete' : 'Sealing…'}</Chip>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 10 }}>
                <SealStep n="1" t="Generating signature" sub="Ed25519" v="0.04 s" done={step >= 1 || done} />
                <SealStep n="2" t="Encoding QR" sub="248-byte payload" v="0.02 s" done={step >= 2 || done} />
                <SealStep n="3" t="Printing on security stock" sub="thermal · void pantograph" v="0.92 s" done={step >= 3 || done} />
                <SealStep n="4" t="Print verified" sub="all features OK" v="0.23 s" done={step >= 4 || done} />
              </div>

              {done && (
              <div style={{ marginTop: 16, display: 'grid', gridTemplateColumns: '180px 1fr auto', gap: 22, alignItems: 'center' }}>
                <PrintPreview />
                <div style={{ fontSize: 12, color: '#9AA2AF', lineHeight: 1.65 }}>
                  Issued ticket · UUID <span className="mono" style={{ color: '#fff' }}>8400a3f2-c9d1-4e7a-b1d2-9a5f0c44ab21</span><br />
                  Verification code <span className="mono" style={{ color: '#FF7A1A', fontWeight: 700, fontSize: 14 }}>7HQ3-K2MP</span> · printed below QR<br />
                  Audit logged · clerk EMP50298444 · counter NDLS-12 · 11:42:18
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button style={{ height: 44, padding: '0 18px', borderRadius: 10, background: 'transparent', color: '#D7DEE8', border: '1px solid #2c3a50', fontWeight: 600, fontSize: 13, cursor: 'pointer' }}>Reprint</button>
                  <button onClick={onNext} style={{ height: 44, padding: '0 22px', borderRadius: 10, background: 'var(--saffron)', color: '#fff', border: 'none', fontWeight: 700, fontSize: 14, cursor: 'pointer' }}>Next booking ↵</button>
                </div>
              </div>
              )}
            </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
function Lab({ v }) {
  return <div style={{ fontSize: 10, color: '#6B7280', textTransform: 'uppercase', letterSpacing: '.1em', fontWeight: 700, marginBottom: 4 }}>{v}</div>;
}
function ClerkStat({ label, v, sub, tone }) {
  const fg = tone === 'ok' ? '#3DD68C' : tone === 'warn' ? '#FFB547' : '#fff';
  return (
    <div>
      <div style={{ fontSize: 10, color: '#6B7280', textTransform: 'uppercase', fontWeight: 700, letterSpacing: '.06em' }}>{label}</div>
      <div className="mono" style={{ fontSize: 22, fontWeight: 700, color: fg, marginTop: 2 }}>{v}</div>
      {sub && <div style={{ fontSize: 10, color: '#6B7280' }}>{sub}</div>}
    </div>
  );
}
function SealStep({ n, t, sub, v, done }) {
  return (
    <div style={{ padding: 12, background: '#0a121c', border: `1px solid ${done ? 'rgba(61,214,140,.3)' : '#243042'}`, borderRadius: 10 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
        <span style={{ width: 18, height: 18, borderRadius: 99, background: done ? '#1F7A4D' : '#243042', color: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 700 }}>{done ? '✓' : n}</span>
        <span style={{ fontSize: 11, fontWeight: 700, color: '#fff' }}>{t}</span>
      </div>
      <div style={{ fontSize: 10, color: '#6B7280' }}>{sub}</div>
      <div className="mono" style={{ fontSize: 11, color: '#3DD68C', marginTop: 4 }}>{v}</div>
    </div>
  );
}
function PrintPreview() {
  return (
    <div style={{ width: 160, height: 100, background: '#F8F4E8', borderRadius: 4, padding: 8, position: 'relative', color: '#0E1620', fontFamily: 'JetBrains Mono', fontSize: 6, overflow: 'hidden' }}>
      <div style={{ fontFamily: 'Inter', fontWeight: 800, fontSize: 7, letterSpacing: '.16em' }}>INDIAN RAILWAYS</div>
      <div>PNR 8421703956</div>
      <div>12952 RAJ EXP</div>
      <div>CSMT → NDLS · 04-MAY</div>
      <div>2A · A1/23 · GENERAL</div>
      <div style={{ position: 'absolute', right: 6, bottom: 6, background: '#fff', padding: 2 }}>
        <QRGlyph size={36} color="#0E1620" seed={11} />
      </div>
      <div style={{ position: 'absolute', right: 6, bottom: 0, fontSize: 5, fontWeight: 700 }}>VC: 7HQ3K2MP</div>
    </div>
  );
}

Object.assign(window, { Screen6Counter });
