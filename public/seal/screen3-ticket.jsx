// Screen 3 — Physical Ticket Sample (sales asset, desktop)
function Screen3Ticket() {
  const [variant, setVariant] = React.useState('counter'); // counter | online | uts
  const [side, setSide] = React.useState('front'); // front | back
  const [uv, setUv] = React.useState(false);
  const [hi, setHi] = React.useState(null); // highlighted feature

  return (
    <div style={{ width: '100%', height: '100%', background: '#F1ECE0', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      {/* toolbar */}
      <div style={{ height: 56, background: '#fff', borderBottom: '1px solid var(--line)', padding: '0 22px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flex: '0 0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <SealMark size={20} color="var(--navy)" />
          <div>
            <div style={{ fontSize: 13, fontWeight: 700 }}>Aonami Seal · Ticket Spec</div>
            <div style={{ fontSize: 10, color: 'var(--muted)' }}>Sales / RFP asset · v0.1</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          <Toggle options={[['counter', 'PRS Counter'], ['online', 'Online (A6)'], ['uts', 'UTS Platform']]} value={variant} onChange={setVariant} />
          <span style={{ width: 12 }} />
          <Toggle options={[['front', 'Front'], ['back', 'Back']]} value={side} onChange={setSide} />
          <span style={{ width: 12 }} />
          <button onClick={() => setUv(!uv)} style={{ height: 32, padding: '0 12px', borderRadius: 8, background: uv ? '#6B4FBB' : '#fff', color: uv ? '#fff' : 'var(--ink)', border: '1px solid var(--line)', fontSize: 11, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ width: 8, height: 8, borderRadius: 99, background: uv ? '#C9B6FF' : '#9AA2AF' }} />
            UV light {uv ? 'ON' : 'OFF'}
          </button>
          <button style={{ height: 32, padding: '0 12px', borderRadius: 8, background: 'var(--navy)', color: '#fff', border: 'none', fontSize: 11, fontWeight: 600 }}>Export PNG / PDF</button>
        </div>
      </div>

      <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', overflow: 'hidden' }}>
        {/* LEFT — ticket */}
        <div style={{ padding: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'linear-gradient(135deg,#E9E2D2 0%,#D8CFB9 100%)', overflow: 'auto' }}>
          <TicketRender variant={variant} side={side} uv={uv} hi={hi} setHi={setHi} />
        </div>

        {/* RIGHT — annotations */}
        <div style={{ padding: 24, overflow: 'auto', background: '#fff', borderLeft: '1px solid var(--line)' }}>
          <div style={{ fontSize: 18, fontWeight: 700 }}>Security feature spec</div>
          <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 4 }}>Hover any feature to highlight on the ticket.</div>
          <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
            {FEATURES.map(f => (
              <FeatureCard key={f.id} f={f} active={hi === f.id} onHover={() => setHi(f.id)} onLeave={() => setHi(null)} />
            ))}
          </div>

          <div style={{ marginTop: 22, padding: 16, background: 'var(--navy)', color: '#fff', borderRadius: 12 }}>
            <div style={{ fontSize: 10, opacity: .7, fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase' }}>Cost summary</div>
            <div style={{ marginTop: 10, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <CostStat label="Per ticket addition" v="₹0.21" sub="vs current ₹0.04 stock" />
              <CostStat label="Uplift" v="+0.6%" sub="of avg ₹35 ticket" />
              <CostStat label="Monthly volume" v="25M" sub="PRS + UTS + IRCTC" />
              <CostStat label="Annualised cost" v="₹6.3 Cr" sub="all-in, security stock" />
            </div>
          </div>
          <div style={{ marginTop: 14, padding: 14, background: 'var(--grey-50)', borderRadius: 12, fontSize: 12, color: 'var(--ink)', lineHeight: 1.55 }}>
            <strong>Production note.</strong> Current PRS thermal stock is replaceable with security-printed coated bond paper from existing IR-empanelled vendors. No new printer hardware required. Ticket roll fits existing PRS counter dispensers. Vendor candidates: TSL Mumbai, BSNL Press Nashik, ISP Nashik.
          </div>
        </div>
      </div>
    </div>
  );
}

function Toggle({ options, value, onChange }) {
  return (
    <div style={{ display: 'inline-flex', background: 'var(--grey-100)', padding: 3, borderRadius: 8, border: '1px solid var(--line)' }}>
      {options.map(([k, l]) => (
        <button key={k} onClick={() => onChange(k)} style={{ height: 26, padding: '0 10px', borderRadius: 6, background: value === k ? '#fff' : 'transparent', color: value === k ? 'var(--ink)' : 'var(--muted)', border: 'none', fontSize: 11, fontWeight: 600, boxShadow: value === k ? '0 1px 2px rgba(0,0,0,.08)' : 'none' }}>{l}</button>
      ))}
    </div>
  );
}

const FEATURES = [
  { id: 'qr',     name: 'Signed QR (Ed25519)', spec: '248-byte payload · pubkey v3 · rotation 12mo', cost: 'Δ ₹0.00 (digital)' },
  { id: 'vc',     name: 'Verification Code', spec: 'HMAC-derived 8-char Crockford base32 · manual fallback', cost: 'Δ ₹0.00' },
  { id: 'pant',   name: 'Void Pantograph', spec: 'Microline 80 lpi · screen ratio 50% · surfaces VOID at 4-pt photocopy contrast', cost: 'Δ ₹0.04 / ticket' },
  { id: 'micro',  name: 'Microtext border', spec: '0.5pt repeating · 4 edges · readable at 10× loupe', cost: 'Δ ₹0.02 / ticket' },
  { id: 'uv',     name: 'UV-reactive ink', spec: 'Long-wave 365nm reactive · IR crest centre mark', cost: 'Δ ₹0.06 / ticket' },
  { id: 'guill',  name: 'Guilloche pattern', spec: 'Reverse-printed on stock · 0.3pt spirograph', cost: 'Δ ₹0.03 / ticket' },
  { id: 'tamp',   name: 'Tamper-evident grid', spec: 'Behind variable fields · 8 lpmm · breaks on erasure', cost: 'Δ ₹0.06 / ticket' },
];

function FeatureCard({ f, active, onHover, onLeave }) {
  return (
    <div onMouseEnter={onHover} onMouseLeave={onLeave} style={{ padding: 12, borderRadius: 10, border: `1px solid ${active ? 'var(--saffron)' : 'var(--line)'}`, background: active ? 'rgba(255,122,26,.06)' : '#fff', transition: 'background .12s, border-color .12s', cursor: 'default' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ fontSize: 13, fontWeight: 700 }}>{f.name}</div>
        <span className="mono" style={{ fontSize: 10, color: 'var(--muted)' }}>{f.cost}</span>
      </div>
      <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 4, lineHeight: 1.5 }}>{f.spec}</div>
    </div>
  );
}

function CostStat({ label, v, sub }) {
  return (
    <div>
      <div style={{ fontSize: 10, opacity: .7, fontWeight: 600, letterSpacing: '.06em', textTransform: 'uppercase' }}>{label}</div>
      <div className="mono" style={{ fontSize: 22, fontWeight: 700, marginTop: 2 }}>{v}</div>
      <div style={{ fontSize: 10, opacity: .7 }}>{sub}</div>
    </div>
  );
}

function TicketRender({ variant, side, uv, hi, setHi }) {
  // Approximate counter ticket (PRS): ~70mm × 200mm at scale.
  // We render a stylised but realistic-looking version, original layout (NOT a copy of any existing IR ticket).
  const isCounter = variant === 'counter';
  const isOnline = variant === 'online';
  const w = isOnline ? 460 : 280;
  const h = isOnline ? 320 : 540;
  const microText = 'INDIANRAILWAYS·INDIANRAILWAYS·';

  return (
    <div style={{ width: w, height: h, background: '#F8F4E8', position: 'relative', boxShadow: '0 30px 60px -20px rgba(0,0,0,.4), 0 0 0 1px rgba(0,0,0,.04)', borderRadius: 2, overflow: 'hidden', fontFamily: 'JetBrains Mono, monospace', color: '#0E1620' }}>

      {/* Guilloche back */}
      {(side === 'back' || true) && (
        <svg style={{ position: 'absolute', inset: 0, opacity: hi === 'guill' ? 0.55 : 0.18, transition: 'opacity .15s', pointerEvents: 'none' }} width="100%" height="100%">
          <defs>
            <pattern id={`gp-${variant}`} x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M0 30 Q15 0 30 30 T60 30" fill="none" stroke="#0B1F3A" strokeWidth="0.4" />
              <path d="M0 30 Q15 60 30 30 T60 30" fill="none" stroke="#0B1F3A" strokeWidth="0.4" />
              <circle cx="30" cy="30" r="14" fill="none" stroke="#0B1F3A" strokeWidth="0.3" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#gp-${variant})`} />
        </svg>
      )}

      {/* Void pantograph (subtle wave, surfaces VOID on hover via opacity) */}
      <svg style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: hi === 'pant' ? 1 : 0.4, transition: 'opacity .15s' }} width="100%" height="100%">
        <defs>
          <pattern id={`vp-${variant}`} x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M0 20 Q10 5 20 20 T40 20" fill="none" stroke="#0B1F3A" strokeWidth={hi === 'pant' ? 0.7 : 0.35} opacity={hi === 'pant' ? 0.25 : 0.12} />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#vp-${variant})`} />
        {hi === 'pant' && (
          <g opacity="0.35">
            {Array.from({ length: 8 }).map((_, i) => (
              <text key={i} x="20" y={50 + i * 70} fontFamily="Inter" fontWeight="800" fontSize="22" fill="#0B1F3A" letterSpacing="6">VOID VOID VOID</text>
            ))}
          </g>
        )}
      </svg>

      {/* Microtext border */}
      <div style={{ position: 'absolute', inset: 4, border: hi === 'micro' ? '1px solid #FF7A1A' : '1px solid transparent', pointerEvents: 'none', transition: 'border-color .15s' }}>
        {['top', 'bottom'].map(edge => (
          <div key={edge} style={{ position: 'absolute', [edge]: -1, left: 0, right: 0, fontSize: hi === 'micro' ? 5 : 3, color: '#0B1F3A', whiteSpace: 'nowrap', overflow: 'hidden', letterSpacing: 0.2, textAlign: 'center' }}>
            {microText.repeat(40)}
          </div>
        ))}
        {['left', 'right'].map(edge => (
          <div key={edge} style={{ position: 'absolute', [edge]: -1, top: 0, bottom: 0, fontSize: hi === 'micro' ? 5 : 3, color: '#0B1F3A', writingMode: 'vertical-rl', textOrientation: 'mixed', whiteSpace: 'nowrap', overflow: 'hidden', letterSpacing: 0.2 }}>
            {microText.repeat(40)}
          </div>
        ))}
      </div>

      {/* UV crest overlay */}
      {uv && (
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at center, rgba(120,90,255,.35), rgba(50,30,120,.05) 60%, transparent 80%)', display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none' }}>
          <div style={{ opacity: 0.85, color: '#C9B6FF', filter: 'drop-shadow(0 0 12px rgba(180,150,255,.8))' }}>
            <GovEmblem size={120} color="#D8C8FF" />
          </div>
        </div>
      )}

      {/* SAMPLE watermark */}
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none', transform: 'rotate(-22deg)', opacity: 0.08 }}>
        <div style={{ fontSize: 64, fontWeight: 900, letterSpacing: '0.2em', fontFamily: 'Inter', color: '#0B1F3A' }}>SAMPLE</div>
      </div>

      {/* Content */}
      {isOnline ? <OnlineLayout hi={hi} /> : <CounterLayout hi={hi} variant={variant} />}
    </div>
  );
}

function CounterLayout({ hi, variant }) {
  return (
    <div style={{ position: 'relative', padding: 14, height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '1px dashed rgba(0,0,0,.3)', paddingBottom: 8 }}>
        <div>
          <div style={{ fontFamily: 'Inter', fontSize: 9, fontWeight: 800, letterSpacing: '.18em' }}>INDIAN RAILWAYS</div>
          <div style={{ fontFamily: 'Inter', fontSize: 7, opacity: .7 }}>{variant === 'uts' ? 'UTS · UNRESERVED' : 'PRS · RESERVED'}</div>
        </div>
        <div style={{ fontFamily: 'Inter', fontSize: 7, textAlign: 'right' }}>
          <div>NDLS · 12</div>
          <div>04-MAY-26 11:42</div>
        </div>
      </div>

      <div style={{ marginTop: 10, fontSize: 9, lineHeight: 1.5 }}>
        <Line k="PNR" v="8421703956" big />
        <Line k="TRAIN" v="12952 RAJDHANI EXP" />
        <Line k="DATE" v="04-MAY-2026" />
        <Line k="FROM" v="CSMT MUMBAI CST" />
        <Line k="TO  " v="NDLS NEW DELHI" />
        <Line k="BOARD" v="BVI BORIVALI · 17:24" />
        <Line k="CLASS" v="2A · A1 / 23 LB" />
        <Line k="QUOTA" v="GENERAL" />
      </div>

      <div style={{ marginTop: 8, padding: 6, background: hi === 'tamp' ? 'rgba(255,122,26,.18)' : 'rgba(11,31,58,.05)', position: 'relative', overflow: 'hidden', borderRadius: 1, transition: 'background .15s' }}>
        <svg style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: hi === 'tamp' ? 0.7 : 0.35 }} width="100%" height="100%">
          <defs>
            <pattern id={`tg-${variant}`} x="0" y="0" width="6" height="6" patternUnits="userSpaceOnUse">
              <path d="M0 3 H6 M3 0 V6" stroke="#0B1F3A" strokeWidth="0.3" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#tg-${variant})`} />
        </svg>
        <div style={{ position: 'relative', fontSize: 9, lineHeight: 1.5 }}>
          <Line k="NAME" v="RAVINDRA S. PATIL" />
          <Line k="AGE" v="41 M" />
          <Line k="FARE" v="₹3,245.00" />
        </div>
      </div>

      <div style={{ flex: 1 }} />

      <div style={{ display: 'flex', gap: 10, alignItems: 'flex-end', borderTop: '1px dashed rgba(0,0,0,.3)', paddingTop: 8 }}>
        <div style={{ flex: 1, fontSize: 7, lineHeight: 1.4 }}>
          <div>BOOKING: IRCTC-WEB</div>
          <div>PAY: UPI ····2840</div>
          <div>ISSUED 17-APR-26 11:42</div>
          <div style={{ marginTop: 4, opacity: .7 }}>Verify at seal.indianrailways.gov.in</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, padding: hi === 'qr' ? 4 : 2, background: hi === 'qr' ? '#FF7A1A' : 'transparent', transition: 'all .15s' }}>
          <div style={{ background: '#fff', padding: 3 }}>
            <QRGlyph size={72} color="#0E1620" seed={11} />
          </div>
          <div style={{ fontSize: 7, fontWeight: 700, letterSpacing: 1, color: hi === 'vc' ? '#FF7A1A' : '#0E1620', background: hi === 'vc' ? 'rgba(255,122,26,.18)' : 'transparent', padding: '1px 3px', transition: 'all .15s' }}>VC: 7HQ3K2MP</div>
        </div>
      </div>
    </div>
  );
}
function OnlineLayout({ hi }) {
  return (
    <div style={{ position: 'relative', padding: 18, height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <div style={{ fontFamily: 'Inter', fontSize: 11, fontWeight: 800, letterSpacing: '.16em' }}>INDIAN RAILWAYS</div>
          <div style={{ fontFamily: 'Inter', fontSize: 9, opacity: .7 }}>e-Ticket · IRCTC web</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: hi === 'qr' ? 4 : 2, background: hi === 'qr' ? '#FF7A1A' : 'transparent' }}>
          <div style={{ background: '#fff', padding: 4 }}><QRGlyph size={84} color="#0E1620" seed={11} /></div>
          <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: 1, marginTop: 3, color: hi === 'vc' ? '#FF7A1A' : '#0E1620', background: hi === 'vc' ? 'rgba(255,122,26,.18)' : 'transparent', padding: '1px 4px' }}>VC: 7HQ3K2MP</div>
        </div>
      </div>
      <div style={{ marginTop: 14, fontSize: 11, lineHeight: 1.6 }}>
        <Line k="PNR" v="8421703956" big />
        <Line k="TRAIN" v="12952 MUMBAI RAJDHANI EXP" />
        <Line k="DATE" v="04-MAY-2026 · DEP 17:00" />
      </div>
      <div style={{ marginTop: 10, display: 'grid', gridTemplateColumns: '1fr auto 1fr', gap: 8, fontSize: 11 }}>
        <div><strong style={{ fontSize: 14 }}>CSMT</strong><div style={{ fontSize: 8, opacity: .7 }}>Mumbai CST</div></div>
        <div style={{ alignSelf: 'center', opacity: .5 }}>→</div>
        <div style={{ textAlign: 'right' }}><strong style={{ fontSize: 14 }}>NDLS</strong><div style={{ fontSize: 8, opacity: .7 }}>New Delhi</div></div>
      </div>
      <div style={{ marginTop: 10, padding: 8, background: hi === 'tamp' ? 'rgba(255,122,26,.18)' : 'rgba(11,31,58,.05)', fontSize: 11, position: 'relative', overflow: 'hidden' }}>
        <svg style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: hi === 'tamp' ? 0.7 : 0.3 }} width="100%" height="100%">
          <defs><pattern id="tgo" x="0" y="0" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0 3 H6 M3 0 V6" stroke="#0B1F3A" strokeWidth="0.3" /></pattern></defs>
          <rect width="100%" height="100%" fill="url(#tgo)" />
        </svg>
        <div style={{ position: 'relative' }}>
          <Line k="NAME" v="RAVINDRA S. PATIL · 41 M" />
          <Line k="CLASS" v="2A · A1 / 23 LOWER · GENERAL" />
          <Line k="FARE" v="₹3,245.00 · UPI ····2840" />
        </div>
      </div>
      <div style={{ flex: 1 }} />
      <div style={{ fontSize: 8, opacity: .7 }}>Verify at seal.indianrailways.gov.in/verify · UUID 8400a3f2-c9d1-4e7a-b1d2-9a5f0c44ab21</div>
    </div>
  );
}
function Line({ k, v, big }) {
  return (
    <div style={{ display: 'flex', gap: 8 }}>
      <span style={{ width: 38, opacity: .6 }}>{k}</span>
      <span style={{ fontWeight: big ? 800 : 600, fontSize: big ? 14 : 'inherit' }}>{v}</span>
    </div>
  );
}

Object.assign(window, { Screen3Ticket });
