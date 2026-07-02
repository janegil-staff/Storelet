// src/app/(dashboard)/dashboard/page.js
'use client';
import { useEffect, useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '../../../lib/api.js';
import { formatMoney } from '../../../lib/money.js';

export default function Dashboard() {
  const router = useRouter();
  const [stores, setStores] = useState(null);
  const [active, setActive] = useState(null);
  const [tab, setTab] = useState('products');
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState('');
  const [creating, setCreating] = useState(false);

  const [newStore, setNewStore] = useState('');
  const newStoreRef = useRef(null);
  const [p, setP] = useState({ title: '', priceMajor: '', stock: '', imageUrl: '', description: '' });

  async function loadStores(selectId) {
    try {
      const { stores } = await api('/api/stores');
      setStores(stores);
      if (stores.length) {
        const pick = selectId ? stores.find(s => s._id === selectId) : (active ? stores.find(s => s._id === active._id) : stores[0]);
        if (pick) selectStore(pick);
      }
    } catch (err) { setError(err.message); }
  }
  useEffect(() => { loadStores(); }, []);

  async function selectStore(s) {
    setActive(s);
    try {
      const [{ products }, { orders }] = await Promise.all([
        api(`/api/stores/${s._id}/products`),
        api(`/api/stores/${s._id}/orders`),
      ]);
      setProducts(products); setOrders(orders);
    } catch (err) { setError(err.message); }
  }

  async function createStore(e) {
    e.preventDefault();
    // Read from state, fall back to the live input value — robust against any
    // controlled-input timing issue.
    const name = (newStore || newStoreRef.current?.value || '').trim();
    if (!name) { newStoreRef.current?.focus(); return; }
    setCreating(true); setError('');
    try {
      const { store } = await api('/api/stores', { method: 'POST', body: { name } });
      setNewStore('');
      if (newStoreRef.current) newStoreRef.current.value = '';
      await loadStores(store._id);
    } catch (err) { setError(err.message); }
    finally { setCreating(false); }
  }

  async function addProduct(e) {
    e.preventDefault();
    if (!p.title.trim() || !active) return;
    setError('');
    try {
      await api(`/api/stores/${active._id}/products`, { method: 'POST', body: p });
      setP({ title: '', priceMajor: '', stock: '', imageUrl: '', description: '' });
      selectStore(active);
    } catch (err) { setError(err.message); }
  }

  async function logout() { await api('/api/auth/me', { method: 'DELETE' }); router.push('/login'); }

  if (stores === null) {
    return <div className="auth-wrap"><div className="muted">Loading your workspace…</div></div>;
  }

  const revenue = orders.filter(o => o.paymentStatus === 'paid').reduce((s, o) => s + o.totalMinor, 0);

  return (
    <div className="shell">
      <aside className="sidebar">
        <div className="brand" style={{ padding: '4px 8px 10px' }}>
          <span className="brand-mark">S</span>Storelet
        </div>
        <div className="nav-label">Your shops</div>
        {stores.map((s) => (
          <div key={s._id} className={`store-pill ${active?._id === s._id ? 'active' : ''}`} onClick={() => selectStore(s)}>
            <span className="store-dot" />{s.name}
          </div>
        ))}

        <form onSubmit={createStore} style={{ padding: '10px 8px 4px' }}>
          <input ref={newStoreRef} className="input" style={{ fontSize: 13, marginBottom: 8 }}
            placeholder="New shop name" value={newStore} onChange={e => setNewStore(e.target.value)} />
          <button className="btn btn-sm btn-block" disabled={creating}>
            {creating ? 'Creating…' : 'Open a shop'}
          </button>
        </form>

        <div className="spacer" />
        <button className="btn btn-ghost btn-sm btn-block" onClick={logout}>Sign out</button>
      </aside>

      <main>
        {error && <div className="error">{error}</div>}

        {!active ? (
          <div className="empty">
            <div className="h2">No shops yet</div>
            <p>Name your first shop in the sidebar to start selling.</p>
          </div>
        ) : (
          <>
            <div className="row" style={{ justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
              <div>
                <div className="eyebrow">Your shop</div>
                <div className="h1">{active.name}</div>
                <a className="link" href={`/store/${active.slug}`} target="_blank" rel="noreferrer" style={{ fontSize: 14 }}>
                  storelet.app/store/{active.slug} ↗
                </a>
              </div>
              <a className="btn btn-ghost btn-sm" href={`/store/${active.slug}`} target="_blank" rel="noreferrer">
                View storefront
              </a>
            </div>

            {/* Stat strip */}
            <div className="grid" style={{ gridTemplateColumns: 'repeat(3,1fr)', marginBottom: 26 }}>
              <div className="card" style={{ padding: 18 }}>
                <div className="eyebrow">Products</div>
                <div className="display tabnums" style={{ fontSize: 30 }}>{products.length}</div>
              </div>
              <div className="card" style={{ padding: 18 }}>
                <div className="eyebrow">Orders</div>
                <div className="display tabnums" style={{ fontSize: 30 }}>{orders.length}</div>
              </div>
              <div className="card" style={{ padding: 18 }}>
                <div className="eyebrow">Revenue</div>
                <div className="display tabnums" style={{ fontSize: 30, color: 'var(--forest)' }}>{formatMoney(revenue, active.currency)}</div>
              </div>
            </div>

            <div className="row" style={{ gap: 8, marginBottom: 20 }}>
              <button className={`tab ${tab === 'products' ? 'active' : ''}`} onClick={() => setTab('products')}>Products</button>
              <button className={`tab ${tab === 'orders' ? 'active' : ''}`} onClick={() => setTab('orders')}>Orders</button>
            </div>

            {tab === 'products' && (
              <>
                <div className="card" style={{ marginBottom: 22 }}>
                  <div className="eyebrow">Add a product</div>
                  <form onSubmit={addProduct}>
                    <div className="field"><label>Title</label><input className="input" value={p.title} onChange={e => setP({ ...p, title: e.target.value })} placeholder="Handmade ceramic mug" /></div>
                    <div className="row" style={{ gap: 12 }}>
                      <div className="field" style={{ flex: 1 }}><label>Price ({active.currency.toUpperCase()})</label><input className="input" value={p.priceMajor} onChange={e => setP({ ...p, priceMajor: e.target.value })} placeholder="24.00" /></div>
                      <div className="field" style={{ flex: 1 }}><label>Stock</label><input className="input" value={p.stock} onChange={e => setP({ ...p, stock: e.target.value })} placeholder="50" /></div>
                    </div>
                    <div className="field"><label>Image URL (optional)</label><input className="input" value={p.imageUrl} onChange={e => setP({ ...p, imageUrl: e.target.value })} placeholder="https://…" /></div>
                    <button className="btn">Add product</button>
                  </form>
                </div>

                {products.length === 0 ? (
                  <div className="empty"><div className="h2">Your shelves are empty</div><p>Add your first product above — it'll appear in your storefront instantly.</p></div>
                ) : (
                  <div className="grid grid-3">
                    {products.map(pr => (
                      <div key={pr._id} className="product-card">
                        <div className="product-img" style={{ backgroundImage: pr.imageUrl ? `url(${pr.imageUrl})` : 'none' }}>
                          {!pr.imageUrl && 'No image'}
                        </div>
                        <div className="product-body">
                          <span className="product-title">{pr.title}</span>
                          <span className="product-price">{formatMoney(pr.priceMinor, active.currency)}</span>
                          <span className="muted" style={{ fontSize: 13 }}>{pr.stock} in stock</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}

            {tab === 'orders' && (
              orders.length === 0 ? (
                <div className="empty"><div className="h2">No orders yet</div><p>When customers buy, their orders show up here.</p></div>
              ) : (
                orders.map(o => (
                  <div key={o._id} className="card" style={{ marginBottom: 12, padding: 18 }}>
                    <div className="row" style={{ justifyContent: 'space-between' }}>
                      <div>
                        <div className="h2" style={{ fontSize: 17 }}>{formatMoney(o.totalMinor, o.currency)}</div>
                        <div className="muted" style={{ fontSize: 13 }}>{o.lines.length} item{o.lines.length !== 1 ? 's' : ''} · {o.customerEmail || 'no email'}</div>
                      </div>
                      <span className={`badge badge-${o.paymentStatus}`}>{o.paymentStatus}</span>
                    </div>
                  </div>
                ))
              )
            )}
          </>
        )}
      </main>
    </div>
  );
}
