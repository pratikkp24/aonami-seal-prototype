// Screen 4 — CRIS Fraud Dashboard (desktop 1440)
function Screen4Dashboard({ onRowClick, onPatternClick, acked = {}, drawer, onCloseDrawer, onAck }) {
  return (
    <div style={{ width: '100%', height: '100%', background: 'var(--grey-50)', display: 'flex', flexDirection: 'column', overflow: 'hidden', fontSize: 12, position: 'relative' }}>
      <DashTopBar />
      <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '230px 1fr', overflow: 'hidden' }}>
        <DashSidebar />
        <DashMain onRowClick={onRowClick} onPatternClick={onPatternClick} acked={acked} />
      </div>
      {drawer && <DashDrawer drawer={drawer} onClose={onCloseDrawer} onAck={onAck} />}
    </div>
  );
}

function DashDrawer({ drawer, onClose, onAck }) {
  return (
    <div style={{ position: 'absolute', inset: 0, background: 'rgba(11,31,58,.32)', zIndex: 50, display: 'flex', justifyContent: 'flex-end' }} onClick={onClose}>
      <div onClick={e => e.stopPropagation()} style={{ width: 480, height: '100%', background: '#fff', boxShadow: '-30px 0 60px -20px rgba(0,0,0,.3)', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--line)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontSize: 10, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '.1em', fontWeight: 700 }}>{drawer.kind === 'scan' ? 'Ticket detail' : 'Pattern investigation'}</div>
            <div style={{ fontSize: 16, fontWeight: 700, marginTop: 2 }}>{drawer.kind === 'scan' ? `UUID ${drawer.row.uuid}` : drawer.p.title}</div>
          </div>
          <button onClick={onClose} style={{ width: 30, height: 30, borderRadius: 8, background: 'var(--grey-100)', border: 'none', cursor: 'pointer', fontSize: 16 }}>✕</button>
        </div>
        <div style={{ flex: 1, overflow: 'auto', padding: 20 }}>
          {drawer.kind === 'scan' ? (
            <>
              <div style={{ padding: 14, borderRadius: 10, background: 'var(--grey-50)', border: '1px solid var(--line)', marginBottom: 14 }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, fontSize: 12 }}>
                  <div><div style={{ fontSize: 10, color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase' }}>Result</div><div style={{ marginTop: 4 }}><ResultChip res={drawer.row.res} /></div></div>
                  <div><div style={{ fontSize: 10, color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase' }}>Time</div><div className="mono" style={{ marginTop: 4, fontWeight: 600 }}>{drawer.row.t}</div></div>
                  <div><div style={{ fontSize: 10, color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase' }}>Location</div><div style={{ marginTop: 4, fontWeight: 600 }}>{drawer.row.loc}</div></div>
                  <div><div style={{ fontSize: 10, color: 'var(--muted)', fontWeight: 700, textTransform: 'uppercase' }}>Train · coach</div><div className="mono" style={{ marginTop: 4, fontWeight: 600 }}>{drawer.row.train}</div></div>
                </div>
              </div>
              <div style={{ fontSize: 11, color: 'var(--muted)', lineHeight: 1.6 }}>
                Read-only audit view. PII suppressed by policy — only ticket UUID, station, train and result are surfaced to fraud analysts. Open Screen 2 to see the full ticket detail with the proper authorisation.
              </div>
              <div style={{ marginTop: 16, fontSize: 11, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '.08em', fontWeight: 700 }}>Audit trail</div>
              <div style={{ marginTop: 8, padding: 12, background: 'var(--grey-50)', borderRadius: 8, fontFamily: 'JetBrains Mono', fontSize: 11, lineHeight: 1.7 }}>
                {drawer.row.t} · {drawer.row.loc} · {drawer.row.res}<br />
                09:14:02 · PRS counter NDLS-12 · issued<br />
                09:14:01 · Seal layer signed (Ed25519)
              </div>
            </>
          ) : (
            <>
              <div style={{ fontSize: 13, color: 'var(--ink)', lineHeight: 1.55 }}>{drawer.p.desc}</div>
              <div style={{ marginTop: 12, fontSize: 11, color: 'var(--muted)' }}>{drawer.p.meta}</div>
              <div style={{ marginTop: 16, padding: 14, borderRadius: 10, background: 'var(--grey-50)', border: '1px solid var(--line)' }}>
                <div style={{ fontSize: 11, fontWeight: 700, marginBottom: 8 }}>Recommended actions</div>
                <ul style={{ margin: 0, paddingLeft: 16, fontSize: 11, color: 'var(--ink)', lineHeight: 1.7 }}>
                  <li>Open zonal commercial GRP/RPF channel</li>
                  <li>Quarantine affected UUIDs in single-use ledger</li>
                  <li>Escalate to Member (Commercial) if pattern persists 2h</li>
                </ul>
              </div>
              <div style={{ marginTop: 14, display: 'flex', gap: 8 }}>
                <button onClick={() => onAck(drawer.p.title)} style={{ flex: 1, height: 40, borderRadius: 8, background: 'var(--navy)', color: '#fff', border: 'none', fontWeight: 700, cursor: 'pointer' }}>Acknowledge</button>
                <button onClick={onClose} style={{ flex: 1, height: 40, borderRadius: 8, background: '#fff', color: 'var(--ink)', border: '1px solid var(--line)', fontWeight: 600, cursor: 'pointer' }}>Close</button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function DashTopBar() {
  return (
    <div style={{ height: 52, background: '#fff', borderBottom: '1px solid var(--line)', padding: '0 22px', display: 'flex', alignItems: 'center', gap: 22, flex: '0 0 auto' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <SealMark size={22} color="var(--navy)" />
        <div>
          <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: '.02em' }}>Aonami Seal · CRIS Console</div>
          <div style={{ fontSize: 10, color: 'var(--muted)' }}>Fraud Operations · Central</div>
        </div>
      </div>
      <div style={{ height: 24, width: 1, background: 'var(--line)' }} />
      <div style={{ display: 'flex', gap: 4 }}>
        {['Overview', 'Live feed', 'Patterns', 'Alerts', 'Reports', 'Audit'].map((t, i) => (
          <span key={t} style={{ padding: '6px 12px', borderRadius: 7, fontSize: 12, fontWeight: 600, color: i === 0 ? 'var(--ink)' : 'var(--muted)', background: i === 0 ? 'var(--grey-100)' : 'transparent', cursor: 'pointer' }}>{t}</span>
        ))}
      </div>
      <div style={{ flex: 1 }} />
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <Chip tone="green" size="sm">● Live · 4 zones</Chip>
        <span style={{ fontSize: 11, color: 'var(--muted)' }}>04 May 2026 · 09:42 IST</span>
        <div style={{ width: 30, height: 30, borderRadius: 99, background: 'var(--navy)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700 }}>AS</div>
      </div>
    </div>
  );
}

function DashSidebar() {
  return (
    <div style={{ background: '#fff', borderRight: '1px solid var(--line)', padding: 14, overflow: 'auto' }}>
      <SideSection title="Filters">
        <Filter k="Date" v="Last 24 h" />
        <Filter k="Zone" v="All zones" />
        <Filter k="Channel" v="PRS · UTS · IRCTC" />
        <Filter k="Result" v="All" />
      </SideSection>
      <SideSection title="Saved views">
        <SideRow icon="●" color="var(--red)" label="Duplicate spike — Western" badge="3" />
        <SideRow icon="●" color="var(--amber)" label="Tampered ring · Bihar" badge="1" />
        <SideRow icon="●" color="var(--navy)" label="My zone — CR" />
      </SideSection>
      <SideSection title="Zones">
        {['Central', 'Western', 'Northern', 'Southern', 'Eastern', 'NE Frontier', 'SCR', 'WR-Mum'].map(z => (
          <SideRow key={z} label={z} small />
        ))}
      </SideSection>
    </div>
  );
}
function SideSection({ title, children }) {
  return (
    <div style={{ marginBottom: 18 }}>
      <div style={{ fontSize: 10, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '.1em', fontWeight: 700, marginBottom: 8, padding: '0 4px' }}>{title}</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>{children}</div>
    </div>
  );
}
function Filter({ k, v }) {
  return (
    <div style={{ padding: '6px 8px', borderRadius: 6, display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 11, cursor: 'pointer' }}>
      <span style={{ color: 'var(--muted)' }}>{k}</span>
      <span style={{ fontWeight: 600 }}>{v} ▾</span>
    </div>
  );
}
function SideRow({ icon, color, label, badge, small }) {
  return (
    <div style={{ padding: small ? '4px 8px' : '7px 8px', borderRadius: 6, display: 'flex', alignItems: 'center', gap: 8, fontSize: small ? 11 : 12, cursor: 'pointer' }}>
      {icon && <span style={{ color, fontSize: 10 }}>{icon}</span>}
      <span style={{ flex: 1, color: 'var(--ink)' }}>{label}</span>
      {badge && <span style={{ background: 'var(--red)', color: '#fff', fontSize: 9, fontWeight: 700, padding: '1px 6px', borderRadius: 99 }}>{badge}</span>}
    </div>
  );
}

function DashMain({ onRowClick, onPatternClick, acked }) {
  return (
    <div style={{ overflow: 'auto', padding: 18 }}>
      {/* KPI strip */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 10 }}>
        <Kpi label="Tickets issued · 24h" v="1.84M" delta="+2.1%" tone="navy" />
        <Kpi label="Scans · 24h" v="612K" delta="+5.4%" />
        <Kpi label="Genuine rate" v="99.94%" delta="+0.01" tone="green" />
        <Kpi label="Duplicate attempts" v="287" delta="+38" tone="red" sub="vs 7d avg 249" />
        <Kpi label="Tampered" v="14" delta="+6" tone="red" />
        <Kpi label="Patterns flagged" v="9" delta="3 high" tone="amber" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '320px 1fr 320px', gap: 14, marginTop: 14, height: 'calc(100% - 80px)' }}>
        <LiveFeed onRowClick={onRowClick} />
        <NetworkMap />
        <PatternsPanel onPatternClick={onPatternClick} acked={acked} />
      </div>
    </div>
  );
}

function Kpi({ label, v, delta, tone = 'neutral', sub }) {
  const tones = {
    neutral: { fg: 'var(--ink)' },
    navy: { fg: 'var(--navy)' },
    green: { fg: 'var(--green-2)' },
    red: { fg: 'var(--red-2)' },
    amber: { fg: '#7A5300' },
  };
  const t = tones[tone];
  return (
    <div style={{ background: '#fff', border: '1px solid var(--line)', borderRadius: 12, padding: '12px 14px' }}>
      <div style={{ fontSize: 10, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '.08em', fontWeight: 700 }}>{label}</div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginTop: 6 }}>
        <span className="mono" style={{ fontSize: 24, fontWeight: 700, color: t.fg, letterSpacing: '-.02em' }}>{v}</span>
        <span className="mono" style={{ fontSize: 11, color: t.fg, opacity: .8 }}>{delta}</span>
      </div>
      {sub && <div style={{ fontSize: 10, color: 'var(--muted)', marginTop: 2 }}>{sub}</div>}
    </div>
  );
}

function LiveFeed({ onRowClick }) {
  const rows = [
    { t: '09:42:18', loc: 'NDLS · gate-3', uuid: '...44ab21', res: 'genuine', train: '12952 A1' },
    { t: '09:42:14', loc: 'CSMT · counter-12', uuid: '...77c104', res: 'genuine', train: '22691 B2' },
    { t: '09:42:09', loc: 'BCT · gate-2', uuid: '...4a91ee', res: 'duplicate', train: '12009 H1' },
    { t: '09:42:03', loc: 'MAS · TTE 50298113', uuid: '...0c1aa8', res: 'genuine', train: '12245 A2' },
    { t: '09:41:58', loc: 'HWH · gate-1', uuid: '...991af3', res: 'tampered', train: '12345 S5' },
    { t: '09:41:52', loc: 'PUNE · TTE 50298440', uuid: '...4421ee', res: 'genuine', train: '11077 D3' },
    { t: '09:41:49', loc: 'LKO · gate-4', uuid: '...887a90', res: 'expired', train: '12553 SL' },
    { t: '09:41:41', loc: 'SBC · TTE 50298302', uuid: '...3c2db0', res: 'genuine', train: '12640 A1' },
    { t: '09:41:35', loc: 'JP · gate-2', uuid: '...118ad2', res: 'duplicate', train: '12015 C1' },
    { t: '09:41:28', loc: 'ADI · counter-8', uuid: '...554cd9', res: 'genuine', train: '12953 B1' },
    { t: '09:41:22', loc: 'BBS · TTE 50298199', uuid: '...777ab4', res: 'invalid', train: '12822 S2' },
    { t: '09:41:17', loc: 'GHY · gate-3', uuid: '...903bd1', res: 'genuine', train: '12509 A1' },
  ];
  return (
    <div style={{ background: '#fff', border: '1px solid var(--line)', borderRadius: 12, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
      <div style={{ padding: '12px 14px', borderBottom: '1px solid var(--line)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div style={{ fontSize: 13, fontWeight: 700 }}>Live scan feed</div>
          <div style={{ fontSize: 10, color: 'var(--muted)' }}>Streaming · UUIDs only · no PII</div>
        </div>
        <Chip tone="green" size="sm">● 612K / 24h</Chip>
      </div>
      <div style={{ overflow: 'auto', flex: 1 }}>
        {rows.map((r, i) => (
          <div key={i} onClick={() => onRowClick && onRowClick(r)} style={{ display: 'grid', gridTemplateColumns: '52px 1fr auto', gap: 8, padding: '8px 14px', borderBottom: '1px solid var(--line)', alignItems: 'center', cursor: 'pointer', fontSize: 11 }}>
            <span className="mono" style={{ color: 'var(--muted)' }}>{r.t}</span>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{r.loc}</div>
              <div className="mono" style={{ fontSize: 10, color: 'var(--muted)' }}>{r.uuid} · {r.train}</div>
            </div>
            <ResultChip res={r.res} />
          </div>
        ))}
      </div>
    </div>
  );
}

function ResultChip({ res }) {
  const map = {
    genuine: { tone: 'green', label: 'GEN' },
    duplicate: { tone: 'red', label: 'DUP' },
    tampered: { tone: 'red', label: 'TMP' },
    invalid: { tone: 'charcoal', label: 'INV' },
    expired: { tone: 'amber', label: 'EXP' },
  };
  const m = map[res];
  return <Chip tone={m.tone} size="sm">{m.label}</Chip>;
}

function NetworkMap() {
  // Original schematic IR network — abstracted nodes and edges.
  const nodes = [
    { id: 'NDLS', x: 360, y: 130, name: 'New Delhi', dup: 12, scans: 48000 },
    { id: 'HWH',  x: 660, y: 240, name: 'Howrah',    dup: 18, scans: 41000 },
    { id: 'CSMT', x: 220, y: 370, name: 'Mumbai',    dup: 34, scans: 62000 },
    { id: 'MAS',  x: 410, y: 520, name: 'Chennai',   dup: 6,  scans: 39000 },
    { id: 'SBC',  x: 320, y: 510, name: 'Bengaluru', dup: 4,  scans: 32000 },
    { id: 'PUNE', x: 270, y: 410, name: 'Pune',      dup: 2,  scans: 22000 },
    { id: 'ADI',  x: 200, y: 270, name: 'Ahmedabad', dup: 8,  scans: 28000 },
    { id: 'JP',   x: 290, y: 220, name: 'Jaipur',    dup: 3,  scans: 18000 },
    { id: 'LKO',  x: 460, y: 200, name: 'Lucknow',   dup: 5,  scans: 24000 },
    { id: 'BBS',  x: 580, y: 360, name: 'Bhubaneswar', dup: 2, scans: 14000 },
    { id: 'GHY',  x: 720, y: 130, name: 'Guwahati',  dup: 1,  scans: 9000 },
    { id: 'PNBE', x: 540, y: 220, name: 'Patna',     dup: 9,  scans: 22000 },
    { id: 'TVC',  x: 350, y: 620, name: 'Trivandrum',dup: 1,  scans: 11000 },
    { id: 'JAT',  x: 310, y: 110, name: 'Jammu',     dup: 1,  scans: 7000 },
  ];
  const edges = [
    ['NDLS','JP'], ['NDLS','LKO'], ['NDLS','PNBE'], ['NDLS','JAT'],
    ['JP','ADI'], ['ADI','CSMT'], ['CSMT','PUNE'], ['PUNE','SBC'],
    ['SBC','MAS'], ['MAS','TVC'], ['LKO','PNBE'], ['PNBE','HWH'],
    ['HWH','BBS'], ['BBS','MAS'], ['HWH','GHY'], ['NDLS','HWH'],
    ['CSMT','MAS'],
  ];
  const idx = Object.fromEntries(nodes.map(n => [n.id, n]));

  return (
    <div style={{ background: '#fff', border: '1px solid var(--line)', borderRadius: 12, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
      <div style={{ padding: '12px 14px', borderBottom: '1px solid var(--line)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div style={{ fontSize: 13, fontWeight: 700 }}>Network heatmap · duplicate attempts</div>
          <div style={{ fontSize: 10, color: 'var(--muted)' }}>IR network schematic · last 24 h · click station to drill</div>
        </div>
        <div style={{ display: 'flex', gap: 4 }}>
          {[['dup', 'Duplicates'], ['tmp', 'Tampered'], ['scn', 'Volume']].map(([k, l], i) => (
            <span key={k} style={{ padding: '4px 9px', borderRadius: 6, fontSize: 10, fontWeight: 600, background: i === 0 ? 'var(--navy)' : 'var(--grey-100)', color: i === 0 ? '#fff' : 'var(--muted)', cursor: 'pointer' }}>{l}</span>
          ))}
        </div>
      </div>
      <div style={{ flex: 1, position: 'relative', overflow: 'hidden', background: 'radial-gradient(ellipse at center, #FAFBFD 0%, #F1F3F7 100%)' }}>
        <svg viewBox="0 0 800 700" style={{ width: '100%', height: '100%' }}>
          {/* India outline silhouette — simplified abstract shape, original */}
          <path d="M 140 160 Q 120 80 220 70 L 330 60 Q 440 70 470 110 Q 520 100 580 130 L 680 110 Q 760 130 770 200 L 760 290 Q 720 320 650 320 L 600 360 Q 580 420 540 470 L 470 540 Q 420 600 360 640 L 310 620 Q 270 580 250 510 L 200 460 Q 160 410 150 340 Q 130 250 140 160 Z" fill="rgba(11,31,58,.04)" stroke="rgba(11,31,58,.18)" strokeWidth="1" strokeDasharray="3 3" />
          {edges.map(([a, b], i) => (
            <line key={i} x1={idx[a].x} y1={idx[a].y} x2={idx[b].x} y2={idx[b].y} stroke="rgba(11,31,58,.18)" strokeWidth="1" />
          ))}
          {nodes.map(n => {
            const r = 6 + Math.sqrt(n.dup) * 3;
            const heat = Math.min(1, n.dup / 20);
            return (
              <g key={n.id}>
                <circle cx={n.x} cy={n.y} r={r + 6} fill={`rgba(200,16,46,${heat * 0.18})`} />
                <circle cx={n.x} cy={n.y} r={r} fill={n.dup > 10 ? '#C8102E' : n.dup > 5 ? '#FF7A1A' : '#0B1F3A'} />
                <text x={n.x + r + 4} y={n.y + 3} fontSize="10" fontWeight="700" fill="#0B1F3A" fontFamily="JetBrains Mono">{n.id}</text>
                <text x={n.x + r + 4} y={n.y + 14} fontSize="8" fill="var(--muted)" fontFamily="Inter">{n.dup} dup</text>
              </g>
            );
          })}
        </svg>
        <div style={{ position: 'absolute', bottom: 12, left: 12, background: '#fff', border: '1px solid var(--line)', borderRadius: 8, padding: '8px 10px', fontSize: 10 }}>
          <div style={{ fontWeight: 700, marginBottom: 4 }}>Duplicate attempts / 24h</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}><span style={{ width: 8, height: 8, borderRadius: 99, background: '#0B1F3A' }} /> ≤ 5</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}><span style={{ width: 10, height: 10, borderRadius: 99, background: '#FF7A1A' }} /> 6–10</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}><span style={{ width: 12, height: 12, borderRadius: 99, background: '#C8102E' }} /> &gt;10</div>
        </div>
      </div>
    </div>
  );
}

function PatternsPanel({ onPatternClick, acked = {} }) {
  const patterns = [
    { sev: 'high', title: 'Impossible-travel UUID', desc: 'Same ticket UUID scanned at NDLS and CSMT within 22 minutes.', meta: '1 UUID · 2 stations', uuid: '...4a91ee' },
    { sev: 'high', title: 'Burst at handheld', desc: 'TTE 50298440 logged 14 duplicates in 9 min — unusual cluster.', meta: 'TTE · BCT division' },
    { sev: 'med',  title: 'Tampered cluster', desc: '6 tampered signatures originating from PNBE counter-3 since 02:00.', meta: '6 events · 1 source' },
    { sev: 'med',  title: 'Manual-entry probing', desc: '47 verification-code attempts from a single IP, 91% fail.', meta: 'IP · IRCTC web' },
    { sev: 'low',  title: 'Repeat-scan offline', desc: '12 scans queued offline >2h on TTE 50298199.', meta: 'sync delay' },
  ];
  return (
    <div style={{ background: '#fff', border: '1px solid var(--line)', borderRadius: 12, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
      <div style={{ padding: '12px 14px', borderBottom: '1px solid var(--line)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div style={{ fontSize: 13, fontWeight: 700 }}>Suspicious patterns</div>
          <div style={{ fontSize: 10, color: 'var(--muted)' }}>Auto-detected · ranked by severity</div>
        </div>
        <span style={{ fontSize: 10, color: 'var(--muted)' }}>9 today</span>
      </div>
      <div style={{ overflow: 'auto', flex: 1, padding: 10, display: 'flex', flexDirection: 'column', gap: 8 }}>
        {patterns.map((p, i) => <PatternCard key={i} p={p} onClick={onPatternClick} acked={!!acked[p.title]} />)}
        <button style={{ marginTop: 4, padding: '12px 14px', borderRadius: 10, border: '1px dashed var(--line)', background: 'transparent', color: 'var(--muted)', fontSize: 11, fontWeight: 600 }}>Generate end-of-day fraud report (PDF)</button>
      </div>
    </div>
  );
}
function PatternCard({ p, onClick, acked }) {
  const tones = { high: { bg: 'rgba(200,16,46,.06)', bd: 'rgba(200,16,46,.4)', fg: '#9E0B23' }, med: { bg: 'rgba(229,161,0,.08)', bd: 'rgba(229,161,0,.4)', fg: '#7A5300' }, low: { bg: 'rgba(11,31,58,.04)', bd: 'var(--line)', fg: 'var(--muted)' } };
  const t = tones[p.sev];
  return (
    <div style={{ padding: 11, background: t.bg, border: `1px solid ${t.bd}`, borderRadius: 10, opacity: acked ? .5 : 1 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
        <span style={{ fontSize: 9, fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', color: t.fg }}>{p.sev} severity{acked ? ' · acknowledged' : ''}</span>
        <span style={{ fontSize: 10, color: 'var(--muted)' }}>{p.meta}</span>
      </div>
      <div style={{ fontSize: 12, fontWeight: 700 }}>{p.title}</div>
      <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 3, lineHeight: 1.45 }}>{p.desc}</div>
      <div style={{ display: 'flex', gap: 6, marginTop: 8 }}>
        <button onClick={() => onClick && onClick(p)} style={{ padding: '5px 10px', borderRadius: 6, background: 'var(--navy)', color: '#fff', border: 'none', fontSize: 10, fontWeight: 600, cursor: 'pointer' }}>Investigate</button>
      </div>
    </div>
  );
}

Object.assign(window, { Screen4Dashboard });
