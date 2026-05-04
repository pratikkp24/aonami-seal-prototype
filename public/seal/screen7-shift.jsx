// Screen 7 — TTE Shift Summary (mobile)
function Screen7Shift({ onBack }) {
  const ctx = React.useContext(window.ScanLogCtx || React.createContext(null));
  const live = (ctx && ctx.log) || [];
  const fallback = [
    { t: '19:42', loc: 'A1 · near Vapi', uuid: '...44ab21', res: 'genuine' },
    { t: '19:38', loc: 'A1 · seat 14', uuid: '...8a13c0', res: 'genuine' },
    { t: '19:31', loc: 'A1 · seat 12', uuid: '...441ee9', res: 'duplicate' },
    { t: '19:24', loc: 'A1 · seat 9', uuid: '...775ad2', res: 'genuine' },
    { t: '19:14', loc: 'A1 · seat 4', uuid: '...8801d3', res: 'tampered' },
  ];
  const scans = live.length ? live : fallback;
  const total = scans.length;
  const count = (k) => scans.filter(s => s.res === k).length;
  return (
    <div className="seal-screen" style={{ background: 'var(--grey-50)', overflow: 'auto' }}>
      <div style={{ background: 'var(--navy)', color: '#fff', paddingTop: 50, paddingBottom: 18, paddingLeft: 18, paddingRight: 18 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <button onClick={onBack} style={{ width: 32, height: 32, borderRadius: 99, background: 'rgba(255,255,255,.10)', border: 'none', color: '#fff', cursor: 'pointer' }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M15 5l-7 7 7 7"/></svg>
          </button>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', opacity: .8 }}>Shift Summary</div>
          <button style={{ width: 32, height: 32, borderRadius: 99, background: 'rgba(255,255,255,.10)', border: 'none', color: '#fff' }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3" /><path d="M19 12a7 7 0 0 0-.1-1.2l2-1.6-2-3.4-2.4.9a7 7 0 0 0-2.1-1.2L14 3h-4l-.4 2.5a7 7 0 0 0-2.1 1.2l-2.4-.9-2 3.4 2 1.6A7 7 0 0 0 5 12a7 7 0 0 0 .1 1.2l-2 1.6 2 3.4 2.4-.9a7 7 0 0 0 2.1 1.2L10 21h4l.4-2.5a7 7 0 0 0 2.1-1.2l2.4.9 2-3.4-2-1.6c.1-.4.1-.8.1-1.2z" /></svg>
          </button>
        </div>
        <div style={{ marginTop: 16, display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ width: 52, height: 52, borderRadius: 99, background: 'var(--saffron)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 18, fontWeight: 800 }}>RM</div>
          <div>
            <div style={{ fontSize: 17, fontWeight: 700 }}>R. Mehta</div>
            <div style={{ fontSize: 11, opacity: .8 }}>TTE 50298113 · 12952 · A1+B2</div>
          </div>
        </div>
        <div style={{ marginTop: 14, fontSize: 11, opacity: .8, display: 'flex', justifyContent: 'space-between' }}>
          <span>Shift started 17:00 · 2h 42m</span>
          <span>Ends 08:35 +1d</span>
        </div>
      </div>

      <div style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ background: '#fff', border: '1px solid var(--line)', borderRadius: 14, padding: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
            <div style={{ fontSize: 11, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '.1em', fontWeight: 700 }}>This shift</div>
            <Chip tone="amber" size="sm">12 pending sync</Chip>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 6 }}>
            <ShiftStat v={String(total)} l="Total" tone="navy" />
            <ShiftStat v={String(count('genuine'))} l="Genuine" tone="green" />
            <ShiftStat v={String(count('duplicate'))} l="Dup." tone="red" />
            <ShiftStat v={String(count('tampered'))} l="Tamp." tone="red" />
            <ShiftStat v={String(count('expired'))} l="Exp." tone="amber" />
          </div>
        </div>

        <div style={{ background: '#fff', border: '1px solid rgba(200,16,46,.25)', borderRadius: 14, padding: 14, display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: 'rgba(200,16,46,.12)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--red)" strokeWidth="2.4"><path d="M12 2 L22 20 L2 20 Z"/><path d="M12 9v5"/></svg>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 700 }}>3 incidents this shift</div>
            <div style={{ fontSize: 11, color: 'var(--muted)' }}>2 duplicates · 1 tampered. View / file report.</div>
          </div>
          <button style={{ height: 36, padding: '0 12px', borderRadius: 8, background: 'var(--red)', color: '#fff', border: 'none', fontSize: 12, fontWeight: 700 }}>File →</button>
        </div>

        <div style={{ background: '#fff', border: '1px solid var(--line)', borderRadius: 14 }}>
          <div style={{ padding: '12px 14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--line)' }}>
            <div style={{ fontSize: 11, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '.1em', fontWeight: 700 }}>Recent scans</div>
            <span style={{ fontSize: 11, color: 'var(--muted)' }}>Filter ▾</span>
          </div>
          {scans.map((s, i) => (
            <div key={i} style={{ padding: '10px 14px', display: 'grid', gridTemplateColumns: '44px 1fr auto', gap: 10, borderBottom: i === scans.length - 1 ? 'none' : '1px solid var(--line)', alignItems: 'center' }}>
              <span className="mono" style={{ fontSize: 11, color: 'var(--muted)' }}>{s.t}</span>
              <div>
                <div style={{ fontSize: 12, fontWeight: 600 }}>{s.loc}</div>
                <div className="mono" style={{ fontSize: 10, color: 'var(--muted)' }}>{s.uuid}</div>
              </div>
              <ResultChipMini res={s.res} />
            </div>
          ))}
        </div>

        <div style={{ background: 'var(--navy)', color: '#fff', borderRadius: 14, padding: 14 }}>
          <div style={{ fontSize: 11, opacity: .7, fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase' }}>Handover</div>
          <div style={{ fontSize: 14, fontWeight: 600, marginTop: 4 }}>Available 30 min before shift end</div>
          <div style={{ fontSize: 11, opacity: .8, marginTop: 4, lineHeight: 1.5 }}>Hand over to the next TTE — generates a signed shift summary PDF + handover record.</div>
          <button disabled style={{ marginTop: 10, width: '100%', height: 44, borderRadius: 10, background: 'rgba(255,255,255,.08)', color: 'rgba(255,255,255,.5)', border: '1px solid rgba(255,255,255,.16)', fontSize: 13, fontWeight: 600 }}>
            Hand over · अगले टीटीई को सौंपें
          </button>
        </div>

        <div style={{ height: 40 }} />
      </div>
    </div>
  );
}
function ShiftStat({ v, l, tone }) {
  const tones = { navy: '#0B1F3A', green: '#1F7A4D', red: '#C8102E', amber: '#7A5300' };
  return (
    <div style={{ textAlign: 'center', padding: '8px 4px' }}>
      <div className="mono" style={{ fontSize: 20, fontWeight: 700, color: tones[tone] }}>{v}</div>
      <div style={{ fontSize: 9, color: 'var(--muted)', textTransform: 'uppercase', fontWeight: 600, letterSpacing: '.06em', marginTop: 1 }}>{l}</div>
    </div>
  );
}
function ResultChipMini({ res }) {
  const map = { genuine: ['green', 'GEN'], duplicate: ['red', 'DUP'], tampered: ['red', 'TMP'], invalid: ['charcoal', 'INV'], expired: ['amber', 'EXP'] };
  const [tone, label] = map[res];
  return <Chip tone={tone} size="sm">{label}</Chip>;
}

Object.assign(window, { Screen7Shift });
