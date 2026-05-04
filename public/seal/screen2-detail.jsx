// Screen 2 — Scan Result · Ticket Detail (mobile)
function Screen2Detail() {
  return (
    <div className="seal-screen" style={{ background: 'var(--grey-50)', overflowY: 'auto' }}>
      {/* Status banner */}
      <div className="bg-genuine" style={{ paddingTop: 44, paddingBottom: 14, paddingLeft: 16, paddingRight: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <button style={{ width: 30, height: 30, borderRadius: 99, background: 'rgba(255,255,255,.18)', border: 'none', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M15 5l-7 7 7 7"/></svg>
          </button>
          <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: '.08em', textTransform: 'uppercase', opacity: .9 }}>Ticket Detail</div>
          <button style={{ width: 30, height: 30, borderRadius: 99, background: 'rgba(255,255,255,.18)', border: 'none', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg>
          </button>
        </div>
        <div style={{ marginTop: 14, display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 44, height: 44, borderRadius: 12, background: 'rgba(255,255,255,.16)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 12.5L11 15.5L16 9.5"/></svg>
          </div>
          <div>
            <div style={{ fontSize: 22, fontWeight: 800, lineHeight: 1 }}>GENUINE</div>
            <div style={{ fontSize: 11, opacity: .85, marginTop: 3 }}>Scanned 19:42 · {MOCK.scan.by}</div>
          </div>
        </div>
        <div style={{ marginTop: 10, fontSize: 10, opacity: .75, display: 'flex', justifyContent: 'space-between' }}>
          <span>{MOCK.scan.location}</span>
          <span>Coach {MOCK.scan.coach}</span>
        </div>
      </div>

      <div style={{ padding: 12, display: 'flex', flexDirection: 'column', gap: 10 }}>
        <DetailCard label="Passenger">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <div style={{ fontSize: 16, fontWeight: 700 }}>{MOCK.passenger.name}</div>
              <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 2 }}>{MOCK.passenger.age} · {MOCK.passenger.gender}</div>
            </div>
            <Chip tone="green" size="sm">Aadhaar verified ✓</Chip>
          </div>
        </DetailCard>

        <DetailCard label="Journey">
          <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr auto', gap: 8, alignItems: 'center' }}>
            <div>
              <div className="mono" style={{ fontSize: 22, fontWeight: 700 }}>{MOCK.journey.fromCode}</div>
              <div style={{ fontSize: 10, color: 'var(--muted)' }}>{MOCK.journey.fromName}</div>
              <div className="mono" style={{ fontSize: 11, marginTop: 4 }}>{MOCK.journey.depart}</div>
            </div>
            <div style={{ textAlign: 'center', color: 'var(--muted)' }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" style={{ display: 'inline-block' }}><path d="M2 12h18l-4-4 1.5-1.5L24 12l-6.5 5.5L16 16l4-4H2z"/></svg>
              <div className="mono" style={{ fontSize: 10, marginTop: 2 }}>15h 35m</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div className="mono" style={{ fontSize: 22, fontWeight: 700 }}>{MOCK.journey.toCode}</div>
              <div style={{ fontSize: 10, color: 'var(--muted)' }}>{MOCK.journey.toName}</div>
              <div className="mono" style={{ fontSize: 11, marginTop: 4 }}>{MOCK.journey.arrive}</div>
            </div>
          </div>
          <div style={{ height: 1, background: 'var(--line)', margin: '12px 0' }} />
          <div style={{ fontSize: 14, fontWeight: 600 }}>{MOCK.journey.train} · {MOCK.journey.trainName}</div>
          <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 2 }}>{MOCK.journey.date}</div>
          <div style={{ marginTop: 10, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
            <SmallStat label="Class" value={MOCK.journey.cls} />
            <SmallStat label="Coach" value={MOCK.journey.coach} />
            <SmallStat label="Berth" value={MOCK.journey.berth} sub={MOCK.journey.berthType} />
            <SmallStat label="Quota" value={MOCK.journey.quota} />
          </div>
          <div style={{ marginTop: 10, padding: 8, background: 'rgba(255,122,26,.08)', borderRadius: 8, fontSize: 11, display: 'flex', alignItems: 'center', gap: 6 }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="#FF7A1A"><path d="M12 2L4 6v6c0 5 3.4 9.4 8 10 4.6-.6 8-5 8-10V6l-8-4z"/></svg>
            <span>Boarding from <strong>{MOCK.journey.boardCode} · {MOCK.journey.boardName}</strong> at {MOCK.journey.boardTime}</span>
          </div>
        </DetailCard>

        <DetailCard label="Booking">
          <Row k="PNR" v={<span className="mono" style={{ fontWeight: 700, fontSize: 14 }}>{MOCK.booking.pnr}</span>} />
          <Row k="Ticket UUID" v={<span className="mono" style={{ fontSize: 10 }}>{MOCK.booking.uuid}</span>} />
          <Row k="Booked on" v={MOCK.booking.bookedOn} />
          <Row k="Channel" v={MOCK.booking.channel} />
          <Row k="Fare" v={MOCK.booking.fare} />
          <Row k="Payment" v={<span className="mono">{MOCK.booking.payment}</span>} />
        </DetailCard>

        <DetailCard label="Verification" accent>
          <Row k="Signature (Ed25519)" v={<span style={{ color: 'var(--green-2)', fontWeight: 600 }}>✓ Valid · IR pubkey v3</span>} />
          <Row k="Single-use ledger" v={<span style={{ color: 'var(--green-2)', fontWeight: 600 }}>✓ First scan</span>} />
          <Row k="Issuance" v={<span className="mono" style={{ fontSize: 11 }}>IRCTC-WEB · 17 Apr</span>} />
          <Row k="Verified at" v={<span style={{ fontSize: 11 }}>local cache · 2ms</span>} />
        </DetailCard>

        <DetailCard label="Audit trail" collapsible>
          <AuditRow t="04 May · 19:42" loc="A1 · TTE 50298113" res="genuine" first />
          <AuditRow t="17 Apr · 11:42" loc="IRCTC-WEB · issued" res="issued" />
        </DetailCard>

        <div style={{ height: 80 }} />
      </div>

      {/* sticky bottom actions */}
      <div style={{ position: 'sticky', bottom: 0, padding: '12px 16px 22px', background: 'linear-gradient(180deg, rgba(248,249,251,0) 0%, rgba(248,249,251,1) 30%)', display: 'flex', gap: 8 }}>
        <button style={{ flex: 1, height: 50, borderRadius: 12, background: 'var(--saffron)', color: '#fff', border: 'none', fontSize: 14, fontWeight: 700 }}>Mark as scanned</button>
        <button style={{ width: 50, height: 50, borderRadius: 12, background: '#fff', border: '1px solid var(--line)' }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9V2h12v7M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2M6 14h12v8H6z"/></svg>
        </button>
        <button style={{ width: 50, height: 50, borderRadius: 12, background: '#fff', border: '1px solid var(--line)' }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--red)" strokeWidth="2"><path d="M12 2 L22 20 L2 20 Z M12 9v5"/></svg>
        </button>
      </div>
    </div>
  );
}

function DetailCard({ label, children, collapsible, accent }) {
  return (
    <div style={{ background: '#fff', borderRadius: 14, padding: 14, border: accent ? '1px solid rgba(31,122,77,.25)' : '1px solid var(--line)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
        <div style={{ fontSize: 10, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '.1em', fontWeight: 700 }}>{label}</div>
        {collapsible && <span style={{ fontSize: 11, color: 'var(--muted)' }}>▾</span>}
      </div>
      {children}
    </div>
  );
}
function Row({ k, v }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 0', fontSize: 12, borderTop: '1px dashed var(--line)' }}>
      <span style={{ color: 'var(--muted)' }}>{k}</span>
      <span style={{ textAlign: 'right' }}>{v}</span>
    </div>
  );
}
function SmallStat({ label, value, sub }) {
  return (
    <div style={{ background: 'var(--grey-50)', borderRadius: 8, padding: '8px 10px' }}>
      <div style={{ fontSize: 9, color: 'var(--muted)', textTransform: 'uppercase', fontWeight: 600, letterSpacing: '.06em' }}>{label}</div>
      <div className="mono" style={{ fontSize: 13, fontWeight: 700, marginTop: 2 }}>{value}</div>
      {sub && <div style={{ fontSize: 9, color: 'var(--muted)' }}>{sub}</div>}
    </div>
  );
}
function AuditRow({ t, loc, res, first }) {
  const tones = { genuine: '#1F7A4D', issued: '#FF7A1A' };
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 0', borderTop: first ? 'none' : '1px dashed var(--line)' }}>
      <span style={{ width: 6, height: 6, borderRadius: 99, background: tones[res] || 'var(--muted)' }} />
      <div style={{ flex: 1 }}>
        <div className="mono" style={{ fontSize: 11, fontWeight: 600 }}>{t}</div>
        <div style={{ fontSize: 11, color: 'var(--muted)' }}>{loc}</div>
      </div>
      <span style={{ fontSize: 10, color: tones[res] || 'var(--muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.06em' }}>{res}</span>
    </div>
  );
}

Object.assign(window, { Screen2Detail });
