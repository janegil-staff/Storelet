// src/app/store/[slug]/page.js
'use client';
import { useEffect, useState, use } from 'react';
import { api } from '../../../lib/api.js';
import { formatMoney } from '../../../lib/money.js';

export default function Storefront({ params }) {
  const { slug } = use(params);
  const [store, setStore] = useState(null);
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState({});
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    api(`/api/storefront/${slug}`)
      .then(({ store, products }) => { setStore(store); setProducts(products); })
      .catch(() => setNotFound(true));
  }, [slug]);

  function add(id) { setCart(c => ({ ...c, [id]: (c[id] || 0) + 1 })); }
  function remove(id) { setCart(c => { const n = { ...c }; if (n[id] > 1) n[id]--; else delete n[id]; return n; }); }

  const items = Object.entries(cart).map(([productId, quantity]) => ({
    productId, quantity, product: products.find(x => x._id === productId),
  })).filter(i => i.product);
  const total = items.reduce((s, i) => s + i.product.priceMinor * i.quantity, 0);
  const count = items.reduce((s, i) => s + i.quantity, 0);

  async function checkout() {
    if (items.length === 0) return;
    setBusy(true); setError('');
    try {
      const { url } = await api('/api/checkout', {
        method: 'POST',
        body: { slug, items: items.map(i => ({ productId: i.productId, quantity: i.quantity })) },
      });
      window.location.href = url;
    } catch (err) { setError(err.message); setBusy(false); }
  }

  if (notFound) return <div className="auth-wrap"><div className="empty"><div className="h2">Shop not found</div><p>This storefront doesn't exist or isn't published yet.</p></div></div>;
  if (!store) return <div className="auth-wrap"><div className="muted">Opening the shop…</div></div>;

  const accent = store.accent && /^#[0-9a-f]{6}$/i.test(store.accent) ? store.accent : '#1f5c46';

  return (
    <div style={{ '--forest': accent }}>
      {/* Shop header — the name gets editorial gravity */}
      <header style={{ background: 'var(--card)', borderBottom: '1px solid var(--line)' }}>
        <div className="container" style={{ padding: '40px 28px 34px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 16 }}>
          <div>
            <div className="eyebrow" style={{ color: accent }}>Storelet shop</div>
            <h1 className="display" style={{ fontSize: 40 }}>{store.name}</h1>
            {store.tagline && <p className="sub" style={{ marginTop: 8, maxWidth: 480 }}>{store.tagline}</p>}
          </div>
          <div className="badge" style={{ background: 'var(--forest-tint)', color: accent, alignSelf: 'center' }}>
            {count > 0 ? `${count} in cart` : 'Browse the shop'}
          </div>
        </div>
      </header>

      <div className="container section" style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 34, alignItems: 'start' }}>
        <div>
          {error && <div className="error">{error}</div>}
          {products.length === 0 ? (
            <div className="empty"><div className="h2">Nothing for sale yet</div><p>This shop hasn't added products.</p></div>
          ) : (
            <div className="grid grid-3">
              {products.map(pr => (
                <div key={pr._id} className="product-card">
                  <div className="product-img" style={{ backgroundImage: pr.imageUrl ? `url(${pr.imageUrl})` : 'none' }}>
                    {!pr.imageUrl && 'No image'}
                  </div>
                  <div className="product-body">
                    <span className="product-title">{pr.title}</span>
                    {pr.description && <span className="muted" style={{ fontSize: 13 }}>{pr.description}</span>}
                    <span className="product-price" style={{ color: accent }}>{formatMoney(pr.priceMinor, store.currency)}</span>
                    <button className="btn btn-sm" style={{ background: accent, marginTop: 4 }} onClick={() => add(pr._id)}>
                      Add to cart
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Cart — sticky, feels like a receipt */}
        <div className="card" style={{ position: 'sticky', top: 28, padding: 20 }}>
          <div className="h2" style={{ marginBottom: 14 }}>Your cart</div>
          {items.length === 0 ? (
            <p className="muted" style={{ fontSize: 14 }}>Nothing here yet. Add something you like.</p>
          ) : (
            <>
              {items.map(i => (
                <div key={i.productId} style={{ marginBottom: 12 }}>
                  <div className="row" style={{ justifyContent: 'space-between', marginBottom: 4 }}>
                    <span style={{ fontSize: 14, fontWeight: 500 }}>{i.product.title}</span>
                    <span className="tabnums" style={{ fontSize: 14, color: accent, fontWeight: 600 }}>{formatMoney(i.product.priceMinor * i.quantity, store.currency)}</span>
                  </div>
                  <div className="row" style={{ gap: 8 }}>
                    <button className="btn btn-ghost btn-sm" style={{ padding: '4px 10px' }} onClick={() => remove(i.productId)}>−</button>
                    <span className="tabnums" style={{ minWidth: 20, textAlign: 'center' }}>{i.quantity}</span>
                    <button className="btn btn-ghost btn-sm" style={{ padding: '4px 10px' }} onClick={() => add(i.productId)}>+</button>
                  </div>
                </div>
              ))}
              <div style={{ borderTop: '1px solid var(--line)', margin: '14px 0', paddingTop: 14 }}>
                <div className="row" style={{ justifyContent: 'space-between' }}>
                  <span className="h2" style={{ fontSize: 16 }}>Total</span>
                  <span className="h2 tabnums" style={{ fontSize: 18, color: accent }}>{formatMoney(total, store.currency)}</span>
                </div>
              </div>
              <button className="btn btn-block" style={{ background: accent }} disabled={busy} onClick={checkout}>
                {busy ? 'Taking you to checkout…' : 'Checkout'}
              </button>
              <p className="muted" style={{ fontSize: 12, textAlign: 'center', marginTop: 10 }}>Secure payment via Stripe</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
