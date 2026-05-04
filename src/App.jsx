import './app.css';

const PERSONAS = [
  {
    href: '/tte.html',
    device: 'Persona · TTE Handheld',
    num: '01 · MOBILE',
    title: 'Travelling Ticket Examiner',
    blurb: 'Sign in on the loco-issued handheld, scan QR codes coach by coach. Watch the second scan of a duplicated ticket flash red — the "aha" moment. Demo: any TTE ID + any password → Sign in.',
    flow: 'Login → Scan → Result → Shift summary',
    featured: true,
  },
  {
    href: '/passenger.html',
    device: 'Persona · Passenger',
    num: '02 · WEB',
    title: 'Passenger Self-Check',
    blurb: 'Public verification page at seal.indianrailways.gov.in/verify. Paste the 8-character code from your printed ticket plus last 4 of PNR. Try codes starting with 7, 8, 9 for different states.',
    flow: 'Entry → Form → Genuine / Used / Not found',
  },
  {
    href: '/cris.html',
    device: 'Persona · CRIS Fraud Ops',
    num: '03 · DESKTOP',
    title: 'CRIS Console',
    blurb: 'Fraud-ops desk at CRIS Delhi. Live verification feed, division heatmap, suspicious patterns auto-detected. Click a pattern to investigate or acknowledge. Demo: any operator ID + any password → Sign in.',
    flow: 'Login → Dashboard → Drawer → Acknowledge',
  },
  {
    href: '/counter.html',
    device: 'Persona · Counter Clerk',
    num: '04 · DESKTOP',
    title: 'Counter Issuance',
    blurb: 'PRS counter terminal at NDLS-12. Confirm a booking; the Seal layer signs, encodes, prints and verifies — under 1.3 s end-to-end. Then ticket sample renders.',
    flow: 'Confirm → Sign → Encode → Print → Verify',
  },
  {
    href: '/ticket.html',
    device: 'Read-only · Audit',
    num: '05 · MOBILE',
    title: 'Ticket Detail',
    blurb: 'Reachable from a TTE result card or a CRIS feed row. Full ticket history: passenger, journey, booking, scan trail. Mobile audit view.',
    flow: 'Audit → Read-only',
  },
  {
    href: '/sample.html',
    device: 'Sales asset',
    num: '06 · DESKTOP',
    title: 'Physical Ticket Sample',
    blurb: 'A spec sheet of the printed-paper anti-counterfeit ticket. Hover any spec card to highlight the corresponding security feature on the ticket — void pantograph, microtext, UV ink, guilloche, signed QR.',
    flow: 'Specs → Hover-highlight',
  },
];

export default function App() {
  return (
    <div className="page">
      <div className="bg-bands" />
      <div className="bg-grid" />
      <div className="wrap">
        <header className="brand">
          <div className="brandmark">
            <img src="/aonami-white.png" alt="Aonami" className="logo-aonami" />
            <div>
              <div className="lede">Aonami Seal</div>
              <div className="hi" style={{ fontSize: 13, color: 'rgba(255,255,255,.55)', marginTop: 2 }}>
                सील · रेलवे टिकट सुरक्षा
              </div>
            </div>
          </div>
          <div className="brand-right">
            <div className="brand-right-text">
              <div style={{ fontSize: 10, color: 'rgba(255,255,255,.5)', letterSpacing: '.04em' }}>Submitted to</div>
              <div style={{ fontSize: 12, color: '#fff', fontWeight: 600, letterSpacing: '.06em', marginTop: 2 }}>INDIAN RAILWAYS</div>
              <div style={{ fontSize: 10, color: 'var(--saffron)', fontWeight: 600, letterSpacing: '.08em', marginTop: 2 }}>RAILTECH PORTAL</div>
              <div style={{ color: 'rgba(255,255,255,.35)', fontFamily: "'JetBrains Mono', monospace", fontSize: 10, marginTop: 4 }}>
                IC0000000192 · prototype
              </div>
            </div>
            <img src="/ir-emblem.svg" alt="Indian Railways" className="logo-ir" />
          </div>
        </header>

        <h1>
          Cryptographically <span className="accent">sealed</span> tickets.<br />
          Verifiable in 250 ms — online or off.
        </h1>
        <p className="subtitle">
          <span className="strong">Aonami Seal</span> issues every Indian Railways ticket — counter, online, UTS — with an Ed25519-signed QR carrying the journey claim and a single-use UUID. Every TTE handheld, station gate and passenger phone can verify <span className="strong">without a network round-trip</span>. A photocopy is detected on the second scan, not by paper feature alone.
        </p>

        <div className="meta-strip">
          <div><strong>~250 ms</strong>verify time, offline</div>
          <div><strong>10k+ /sec</strong>signing throughput per node</div>
          <div><strong>~150 bytes</strong>signed QR payload</div>
          <div><strong>Ed25519</strong>signature scheme</div>
        </div>

        <div className="grid">
          {PERSONAS.map((p) => (
            <a key={p.href} className={`card ${p.featured ? 'featured' : ''}`} href={p.href}>
              <div className="device">{p.device}</div>
              <div className="num">{p.num}</div>
              <h3>{p.title}</h3>
              <p className="who">{p.blurb}</p>
              <div className="flow">{p.flow}</div>
              <span className="arrow">→</span>
            </a>
          ))}
        </div>

        <footer className="foot">
          <div>Authorised personnel only · Government of India · Ministry of Railways</div>
          <div>
            Aonami Technologies ·{' '}
            <a href="mailto:info@aonamitech.com">info@aonamitech.com</a>
          </div>
        </footer>
      </div>
    </div>
  );
}
