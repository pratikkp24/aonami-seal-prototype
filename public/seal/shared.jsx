// Shared primitives for Aonami Seal screens
// All components exported to window at end so cross-script Babel scopes work.

// ─── Indian Railways official emblem ───
// Renders the real IR emblem from /ir-emblem.svg (transparent SVG).
// `color` prop kept for API compatibility — ignored, emblem keeps its true colours.
function GovEmblem({ size = 24 }) {
  return (
    <img
      src="/ir-emblem.svg"
      alt="Indian Railways"
      width={size}
      height={size}
      style={{ display: 'inline-block', objectFit: 'contain' }}
    />
  );
}

function IRWordmark({ small = false, dark = false }) {
  const c = dark ? '#fff' : 'var(--navy)';
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <GovEmblem size={small ? 18 : 24} color={c} />
      <div style={{ lineHeight: 1.05 }}>
        <div style={{ fontSize: small ? 10 : 12, fontWeight: 700, letterSpacing: '0.08em', color: c, textTransform: 'uppercase' }}>
          Indian Railways
        </div>
        <div className="hi" style={{ fontSize: small ? 9 : 11, fontWeight: 500, color: c, opacity: 0.8 }}>
          भारतीय रेल
        </div>
      </div>
    </div>
  );
}

function SealMark({ size = 14, color = 'currentColor' }) {
  // Aonami Seal product mark — a hexagonal seal-stamp glyph
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2 L21 7 V17 L12 22 L3 17 V7 Z" fill="none" stroke={color} strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M8.5 12 L11 14.5 L15.5 10" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// ─── Phone bezel ───
function PhoneFrame({ children, w = 390, h = 844, label }) {
  return (
    <div
      style={{
        width: w, height: h, borderRadius: 44, padding: 10,
        background: '#0a0a0a',
        boxShadow: '0 1px 0 rgba(255,255,255,.06) inset, 0 30px 60px -20px rgba(0,0,0,.35)',
        position: 'relative', flex: '0 0 auto',
      }}
    >
      <div style={{ width: '100%', height: '100%', borderRadius: 36, overflow: 'hidden', background: '#fff', position: 'relative' }}>
        {/* status bar */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 22px', fontSize: 13, fontWeight: 600, color: '#fff', mixBlendMode: 'difference', zIndex: 50, pointerEvents: 'none' }}>
          <span style={{ fontVariantNumeric: 'tabular-nums' }}>09:42</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <svg width="16" height="11" viewBox="0 0 16 11"><path d="M1 9h2v2H1zM5 6h2v5H5zM9 3h2v8H9zM13 0h2v11h-2z" fill="currentColor" /></svg>
            <svg width="14" height="11" viewBox="0 0 14 11"><path d="M7 2.5C5.1 2.5 3.4 3.2 2.1 4.4l-1-1.1C2.7 1.8 4.7 1 7 1s4.3.8 5.9 2.3l-1 1.1C10.6 3.2 8.9 2.5 7 2.5zm0 3C5.9 5.5 4.9 5.9 4.1 6.6L3.1 5.5C4.2 4.6 5.5 4 7 4s2.8.6 3.9 1.5l-1 1.1C9.1 5.9 8.1 5.5 7 5.5zm0 3a1.5 1.5 0 110 3 1.5 1.5 0 010-3z" fill="currentColor"/></svg>
            <svg width="24" height="11" viewBox="0 0 24 11"><rect x="0.5" y="0.5" width="20" height="10" rx="2" fill="none" stroke="currentColor"/><rect x="2" y="2" width="14" height="7" rx="1" fill="currentColor"/><rect x="21" y="3.5" width="2" height="4" rx="1" fill="currentColor"/></svg>
          </span>
        </div>
        {/* notch */}
        <div style={{ position: 'absolute', top: 8, left: '50%', transform: 'translateX(-50%)', width: 110, height: 28, borderRadius: 16, background: '#0a0a0a', zIndex: 60 }} />
        {children}
      </div>
    </div>
  );
}

// ─── Tablet (gate) frame ───
function TabletFrame({ children, w = 1280, h = 800 }) {
  return (
    <div style={{ width: w, height: h, borderRadius: 22, padding: 14, background: '#0a0a0a', boxShadow: '0 30px 80px -30px rgba(0,0,0,.4)' }}>
      <div style={{ width: '100%', height: '100%', borderRadius: 12, overflow: 'hidden', background: '#fff', position: 'relative' }}>{children}</div>
    </div>
  );
}

// ─── Browser chrome ───
function BrowserFrame({ children, w = 1440, h = 900, url = 'https://seal.indianrailways.gov.in/verify' }) {
  return (
    <div style={{ width: w, height: h, borderRadius: 14, overflow: 'hidden', background: '#fff', boxShadow: '0 30px 80px -30px rgba(0,0,0,.35)', display: 'flex', flexDirection: 'column' }}>
      <div style={{ height: 40, background: '#E8EAEE', borderBottom: '1px solid #d0d4dc', display: 'flex', alignItems: 'center', padding: '0 14px', gap: 10, flex: '0 0 auto' }}>
        <div style={{ display: 'flex', gap: 6 }}>
          <span style={{ width: 11, height: 11, borderRadius: 99, background: '#FF5F57' }} />
          <span style={{ width: 11, height: 11, borderRadius: 99, background: '#FEBC2E' }} />
          <span style={{ width: 11, height: 11, borderRadius: 99, background: '#28C840' }} />
        </div>
        <div style={{ flex: 1, height: 22, borderRadius: 6, background: '#fff', display: 'flex', alignItems: 'center', padding: '0 10px', fontSize: 11, color: '#3A4250', maxWidth: 600, margin: '0 auto', border: '1px solid #d0d4dc' }}>
          <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor" style={{ marginRight: 6, color: '#1F7A4D' }}><path d="M12 1a5 5 0 0 0-5 5v3H5v13h14V9h-2V6a5 5 0 0 0-5-5zm-3 8V6a3 3 0 1 1 6 0v3H9z"/></svg>
          {url}
        </div>
        <div style={{ width: 40 }} />
      </div>
      <div style={{ flex: 1, overflow: 'hidden' }}>{children}</div>
    </div>
  );
}

// ─── Desktop window (admin) ───
function DesktopFrame({ children, w = 1440, h = 900, title = 'Aonami Seal · CRIS Console' }) {
  return (
    <div style={{ width: w, height: h, borderRadius: 14, overflow: 'hidden', background: '#fff', boxShadow: '0 30px 80px -30px rgba(0,0,0,.35)', display: 'flex', flexDirection: 'column' }}>
      <div style={{ height: 36, background: '#E8EAEE', borderBottom: '1px solid #d0d4dc', display: 'flex', alignItems: 'center', padding: '0 14px', gap: 10, flex: '0 0 auto' }}>
        <div style={{ display: 'flex', gap: 6 }}>
          <span style={{ width: 11, height: 11, borderRadius: 99, background: '#FF5F57' }} />
          <span style={{ width: 11, height: 11, borderRadius: 99, background: '#FEBC2E' }} />
          <span style={{ width: 11, height: 11, borderRadius: 99, background: '#28C840' }} />
        </div>
        <div style={{ flex: 1, textAlign: 'center', fontSize: 12, color: '#3A4250', fontWeight: 500 }}>{title}</div>
        <div style={{ width: 60 }} />
      </div>
      <div style={{ flex: 1, overflow: 'hidden' }}>{children}</div>
    </div>
  );
}

// ─── QR placeholder (deterministic-looking grid) ───
function QRGlyph({ size = 96, color = '#0E1620', bg = 'transparent', seed = 7 }) {
  const cells = 21;
  const cell = size / cells;
  const rng = (n) => {
    const x = Math.sin(n * (seed + 1.3)) * 10000;
    return x - Math.floor(x);
  };
  const blocks = [];
  for (let r = 0; r < cells; r++) {
    for (let c = 0; c < cells; c++) {
      // finder patterns
      const inFinder =
        (r < 7 && c < 7) ||
        (r < 7 && c >= cells - 7) ||
        (r >= cells - 7 && c < 7);
      if (inFinder) continue;
      if (rng(r * 31 + c) > 0.55) {
        blocks.push(<rect key={`${r}-${c}`} x={c * cell} y={r * cell} width={cell} height={cell} fill={color} />);
      }
    }
  }
  const finder = (x, y) => (
    <g key={`f-${x}-${y}`}>
      <rect x={x} y={y} width={cell * 7} height={cell * 7} fill={color} />
      <rect x={x + cell} y={y + cell} width={cell * 5} height={cell * 5} fill={bg === 'transparent' ? '#fff' : bg} />
      <rect x={x + cell * 2} y={y + cell * 2} width={cell * 3} height={cell * 3} fill={color} />
    </g>
  );
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ background: bg, display: 'block' }}>
      {blocks}
      {finder(0, 0)}
      {finder((cells - 7) * cell, 0)}
      {finder(0, (cells - 7) * cell)}
    </svg>
  );
}

// ─── Pill / chip ───
function Chip({ children, tone = 'neutral', size = 'sm' }) {
  const tones = {
    neutral: { bg: 'rgba(11,31,58,.06)', fg: 'var(--navy)' },
    green:   { bg: 'rgba(31,122,77,.12)', fg: '#155D3A' },
    red:     { bg: 'rgba(200,16,46,.12)', fg: '#9E0B23' },
    amber:   { bg: 'rgba(229,161,0,.16)', fg: '#7A5300' },
    charcoal:{ bg: 'rgba(42,42,42,.10)', fg: '#2A2A2A' },
    saffron: { bg: 'rgba(255,122,26,.14)', fg: '#9A4506' },
    onDark:  { bg: 'rgba(255,255,255,.14)', fg: '#fff' },
  };
  const t = tones[tone] || tones.neutral;
  const px = size === 'lg' ? 12 : size === 'md' ? 10 : 8;
  const py = size === 'lg' ? 5 : size === 'md' ? 4 : 3;
  const fs = size === 'lg' ? 12 : size === 'md' ? 11 : 10;
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, background: t.bg, color: t.fg, padding: `${py}px ${px}px`, borderRadius: 99, fontSize: fs, fontWeight: 600, letterSpacing: '0.02em' }}>
      {children}
    </span>
  );
}

// ─── Mock data ───
const MOCK = {
  passenger: {
    name: 'RAVINDRA S. PATIL',
    age: 41, gender: 'M',
    aadhaarVerified: true,
  },
  journey: {
    train: '12952', trainName: 'Mumbai Rajdhani Express',
    fromCode: 'CSMT', fromName: 'Mumbai CSMT',
    toCode: 'NDLS', toName: 'New Delhi',
    date: '04 May 2026', depart: '17:00', arrive: '08:35 (+1d)',
    boardCode: 'BVI', boardName: 'Borivali', boardTime: '17:24',
    cls: '2A', coach: 'A1', berth: '23', berthType: 'Lower',
    quota: 'General',
  },
  booking: {
    pnr: '8421703956',
    uuid: '8400a3f2-c9d1-4e7a-b1d2-9a5f0c44ab21',
    uuidShort: '...44ab21',
    bookedOn: '17 Apr 2026 · 11:42',
    channel: 'IRCTC web',
    fare: '₹3,245',
    payment: 'UPI ····2840',
    issuedBy: 'IRCTC-WEB',
    vCode: '7HQ3K2MP',
  },
  scan: {
    by: 'TTE 50298113 · R. Mehta',
    train: '12952', coach: 'A1',
    at: '04 May 2026 · 19:42',
    location: 'Near Vapi (BVI–ST section)',
  },
};

// Helpers
const nbsp = '\u00A0';

Object.assign(window, {
  GovEmblem, IRWordmark, SealMark,
  PhoneFrame, TabletFrame, BrowserFrame, DesktopFrame,
  QRGlyph, Chip, MOCK, nbsp,
});
