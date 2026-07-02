// src/app/page.js
import Link from 'next/link';

export default function Landing() {
  return (
    <div>
      <div className="topbar">
        <div className="brand"><span className="brand-mark">S</span>Storelet</div>
        <div className="row">
          <Link className="btn btn-ghost btn-sm" href="/login">Sign in</Link>
          <Link className="btn btn-sm" href="/register">Open your shop</Link>
        </div>
      </div>

      <div className="container" style={{ paddingTop: 90, paddingBottom: 40, textAlign: 'center' }}>
        <div className="eyebrow">For makers, sellers & side-hustles</div>
        <h1 className="display" style={{ fontSize: 60, maxWidth: 760, margin: '0 auto 20px', lineHeight: 1.02 }}>
          Your own shop,<br />open by tonight.
        </h1>
        <p className="sub" style={{ fontSize: 19, maxWidth: 520, margin: '0 auto 32px' }}>
          Name your shop, list what you make, and share one link. Customers browse and pay — you get the order. No code, no monthly fee to start.
        </p>
        <div className="row" style={{ justifyContent: 'center' }}>
          <Link className="btn" href="/register" style={{ fontSize: 16, padding: '15px 30px' }}>Open your shop</Link>
          <Link className="btn btn-ghost" href="/login" style={{ fontSize: 16, padding: '15px 24px' }}>Sign in</Link>
        </div>
      </div>

      <div className="container section">
        <div className="grid" style={{ gridTemplateColumns: 'repeat(3,1fr)', marginTop: 20 }}>
          <div className="card">
            <div className="eyebrow">01 — Name it</div>
            <div className="h2" style={{ marginBottom: 8 }}>Your storefront</div>
            <p className="sub">A shop at storelet.app/store/your-name that anyone can visit and buy from.</p>
          </div>
          <div className="card">
            <div className="eyebrow">02 — Stock it</div>
            <div className="h2" style={{ marginBottom: 8 }}>Add products</div>
            <p className="sub">Title, price, a photo, stock count. It's live the moment you save.</p>
          </div>
          <div className="card">
            <div className="eyebrow">03 — Sell it</div>
            <div className="h2" style={{ marginBottom: 8 }}>Get paid</div>
            <p className="sub">Secure Stripe checkout. Orders land in your dashboard the instant they're paid.</p>
          </div>
        </div>
      </div>

      <footer className="container" style={{ padding: '40px 28px 60px', textAlign: 'center' }}>
        <p className="muted" style={{ fontSize: 13 }}>Storelet — a small place to sell what you make.</p>
      </footer>
    </div>
  );
}
