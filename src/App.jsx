import { useMemo, useState } from 'react'
import { products, categories } from './data/products'

const WHATSAPP_NUMBER = '51982635798' // WhatsApp de Ruby Collection

function formatPrice(value) {
  return `S/ ${value}`
}

function waLink(product) {
  const text = `Hola Ruby Collection, quiero pedir el ${product.name} (talla: ).`
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
}

function AnnouncementBar() {
  return (
    <div className="announcement">
      <strong>Promos por mayor</strong> — Lleva 3 unidades y paga menos · Envíos coordinados por WhatsApp
    </div>
  )
}

function Header({ cartCount, onCartClick }) {
  return (
    <header className="header">
      <div className="container header-inner">
        <a className="brand" href="#inicio" aria-label="Ruby Collection inicio">
          <span className="brand-mark">R</span>
          <span className="brand-name">RUBY <span className="brand-light">COLLECTION</span></span>
        </a>
        <nav className="nav">
          <a href="#catalogo">Catálogo</a>
          <a href="#beneficios">Beneficios</a>
          <a href="#contacto">Contacto</a>
        </nav>
        <button className="cart-btn" onClick={onCartClick} aria-label="Abrir carrito">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M6 8V6a6 6 0 1 1 12 0v2" /><path d="M3 8h18l-1 13H4L3 8Z" />
          </svg>
          <span>Pedido</span>
          {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </button>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="hero-bg" aria-hidden="true">
        <img src="/images/page-05.jpg" alt="" />
        <div className="hero-overlay" />
      </div>
      <div className="container hero-content">
        <p className="eyebrow">Catálogo oficial · 2027</p>
        <h1>Tu estilo,<br /><em>sin esfuerzo.</em></h1>
        <p className="hero-lead">
          Prendas frescas, cómodas y listas para combinar. Descubre la nueva colección y arma tu pedido en minutos.
        </p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#catalogo">Explorar catálogo</a>
          <a className="btn btn-ghost" href="#contacto">Consultar por WhatsApp</a>
        </div>
        <div className="hero-stats">
          <div><strong>13+</strong><span>Modelos</span></div>
          <div><strong>S/ 7</strong><span>Desde</span></div>
          <div><strong>3x</strong><span>Precio por mayor</span></div>
        </div>
      </div>
    </section>
  )
}

function ProductCard({ product, onOpen, onAdd }) {
  return (
    <article className="card" onClick={() => onOpen(product)} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && onOpen(product)}>
      <div className="card-media">
        <img src={product.image} alt={product.name} loading="lazy" />
        {product.badge && <span className="badge">{product.badge}</span>}
        <div className="card-hover">
          <span>Ver detalles</span>
        </div>
      </div>
      <div className="card-body">
        <p className="card-category">{product.category}</p>
        <h3 className="card-title">{product.name}</h3>
        <p className="card-meta">Tela {product.fabric} · {product.sizes.join(', ')}</p>
        <div className="card-bottom">
          <div className="price">
            <span className="price-main">{formatPrice(product.price)}</span>
            <span className="price-unit">c/u</span>
          </div>
          {product.promo && (
            <span className="promo-pill">{product.promo.qty}x {formatPrice(product.promo.price)}</span>
          )}
        </div>
        <button
          className="btn btn-small btn-secondary card-add"
          onClick={(e) => { e.stopPropagation(); onAdd(product) }}
        >
          Agregar al pedido
        </button>
      </div>
    </article>
  )
}

function ProductModal({ product, onClose, onAdd }) {
  if (!product) return null
  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label={product.name}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Cerrar">×</button>
        <div className="modal-media">
          <img src={product.image} alt={product.name} />
        </div>
        <div className="modal-body">
          <p className="eyebrow">{product.category}</p>
          <h2>{product.name}</h2>
          <p className="modal-fabric">Tela: <strong>{product.fabric}</strong></p>
          <div className="modal-prices">
            <div className="modal-price-row">
              <span className="modal-price">{formatPrice(product.price)}</span>
              <span className="muted">por unidad</span>
            </div>
            {product.promo && (
              <div className="modal-promo">
                Promo: {product.promo.qty} por {formatPrice(product.promo.price)}
              </div>
            )}
            {product.variants && product.variants.map((v, i) => (
              <div className="modal-variant" key={i}>
                <span>{v.label}:</span>
                <strong>{formatPrice(v.price)}</strong>
                <span className="muted">({v.promo.qty} por {formatPrice(v.promo.price)})</span>
              </div>
            ))}
          </div>
          <div className="modal-block">
            <span className="label">Tallas disponibles</span>
            <div className="sizes">
              {product.sizes.map((s) => <span className="size-pill" key={s}>{s}</span>)}
            </div>
          </div>
          <p className="modal-note">* {product.colorsNote}. Consulta disponibilidad por WhatsApp.</p>
          <div className="modal-actions">
            <button className="btn btn-primary" onClick={() => { onAdd(product); onClose(); }}>Agregar al pedido</button>
            <a className="btn btn-whatsapp" href={waLink(product)} target="_blank" rel="noreferrer">Pedir por WhatsApp</a>
          </div>
        </div>
      </div>
    </div>
  )
}

function CartDrawer({ open, items, onClose, onRemove, onClear }) {
  const total = items.reduce((sum, p) => sum + p.price, 0)
  const message = items.length
    ? `Hola Ruby Collection, quiero hacer este pedido:\n${items.map((p) => `- ${p.name} (${formatPrice(p.price)})`).join('\n')}\nTotal referencial: ${formatPrice(total)}`
    : ''
  return (
    <div className={`drawer-wrap ${open ? 'open' : ''}`} aria-hidden={!open}>
      <div className="drawer-backdrop" onClick={onClose} />
      <aside className="drawer">
        <div className="drawer-head">
          <h3>Tu pedido</h3>
          <button className="modal-close" onClick={onClose} aria-label="Cerrar">×</button>
        </div>
        {items.length === 0 ? (
          <div className="drawer-empty">
            <p>Aún no agregaste productos.</p>
            <a className="btn btn-secondary" href="#catalogo" onClick={onClose}>Explorar catálogo</a>
          </div>
        ) : (
          <>
            <ul className="cart-list">
              {items.map((p, idx) => (
                <li className="cart-item" key={`${p.id}-${idx}`}>
                  <img src={p.image} alt={p.name} />
                  <div className="cart-item-info">
                    <span className="cart-item-name">{p.name}</span>
                    <span className="cart-item-price">{formatPrice(p.price)}</span>
                  </div>
                  <button className="cart-remove" onClick={() => onRemove(idx)} aria-label="Quitar">×</button>
                </li>
              ))}
            </ul>
            <div className="drawer-foot">
              <div className="cart-total">
                <span>Total referencial</span>
                <strong>{formatPrice(total)}</strong>
              </div>
              <p className="cart-note">* El total es referencial (por unidad). Las promos por mayor se coordinan por WhatsApp.</p>
              <a
                className="btn btn-primary btn-full"
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`}
                target="_blank"
                rel="noreferrer"
              >
                Enviar pedido por WhatsApp
              </a>
              <button className="btn-link" onClick={onClear}>Vaciar pedido</button>
            </div>
          </>
        )}
      </aside>
    </div>
  )
}

function Benefits() {
  const items = [
    { title: 'Precios por mayor', text: 'Lleva 3 unidades y accede a precios especiales en modelos seleccionados.' },
    { title: 'Telas cómodas', text: 'Panameño, lino, crepé, seda y más. Prendas pensadas para el día a día.' },
    { title: 'Atención directa', text: 'Coordina tallas, colores y entrega directo por WhatsApp, sin complicaciones.' },
  ]
  return (
    <section className="section section-soft" id="beneficios">
      <div className="container">
        <div className="section-head center">
          <p className="eyebrow">¿Por qué Ruby?</p>
          <h2>Lo esencial, hecho bien.</h2>
        </div>
        <div className="benefits-grid">
          {items.map((it) => (
            <div className="benefit" key={it.title}>
              <div className="benefit-icon" aria-hidden="true">✦</div>
              <h3>{it.title}</h3>
              <p>{it.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section className="section contact" id="contacto">
      <div className="container contact-inner">
        <div>
          <p className="eyebrow">Haz tu pedido</p>
          <h2>¿Lista para estrenar?</h2>
          <p className="contact-text">
            Escríbenos por WhatsApp para consultar colores, tallas disponibles y coordinar tu entrega.
            Atendemos pedidos por unidad y por mayor.
          </p>
          <a className="btn btn-primary" href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer">
            Hablar por WhatsApp
          </a>
          <p className="contact-note">* Reemplaza el número de WhatsApp en el código por el número real de la tienda.</p>
        </div>
        <div className="contact-card">
          <div className="contact-card-inner">
            <span className="brand-mark large">R</span>
            <p className="contact-brand">RUBY COLLECTION</p>
            <p className="contact-tag">Catálogo oficial</p>
            <div className="contact-lines">
              <p><span>📦</span> Entregas coordinadas</p>
              <p><span>💬</span> Atención por WhatsApp</p>
              <p><span>🏷️</span> Precios por unidad y por mayor</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p className="footer-brand">RUBY COLLECTION</p>
        <p>© 2027 Ruby Collection. Prototipo de catálogo web.</p>
      </div>
    </footer>
  )
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState('Todos')
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState('featured')
  const [selected, setSelected] = useState(null)
  const [cart, setCart] = useState([])
  const [cartOpen, setCartOpen] = useState(false)
  const [notice, setNotice] = useState('')

  const filtered = useMemo(() => {
    let list = products.filter((p) => {
      const matchCat = activeCategory === 'Todos' || p.category === activeCategory
      const q = query.trim().toLowerCase()
      const matchQ = !q || p.name.toLowerCase().includes(q) || p.fabric.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
      return matchCat && matchQ
    })
    if (sort === 'price-asc') list = [...list].sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') list = [...list].sort((a, b) => b.price - a.price)
    if (sort === 'name') list = [...list].sort((a, b) => a.name.localeCompare(b.name))
    return list
  }, [activeCategory, query, sort])

  function addToCart(product) {
    setCart((c) => [...c, product])
    setNotice(`${product.name} agregado al pedido`)
    window.clearTimeout(addToCart._t)
    addToCart._t = window.setTimeout(() => setNotice(''), 2200)
  }

  function removeFromCart(index) {
    setCart((c) => c.filter((_, i) => i !== index))
  }

  return (
    <div className="app">
      <AnnouncementBar />
      <Header cartCount={cart.length} onCartClick={() => setCartOpen(true)} />
      <Hero />

      <section className="section" id="catalogo">
        <div className="container">
          <div className="section-head row">
            <div>
              <p className="eyebrow">Nuestro catálogo</p>
              <h2>Encuentra tu próxima prenda favorita</h2>
              <p className="section-lead">Precios por unidad. Aprovecha las promos llevando 3.</p>
            </div>
            <div className="catalog-controls">
              <label className="search">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
                <input
                  type="search"
                  placeholder="Buscar prenda o tela..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </label>
              <select className="select" value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Ordenar">
                <option value="featured">Destacados</option>
                <option value="price-asc">Precio: menor a mayor</option>
                <option value="price-desc">Precio: mayor a menor</option>
                <option value="name">Nombre</option>
              </select>
            </div>
          </div>

          <div className="filters" aria-label="Categorías">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`filter ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="catalog-meta">
            <span>{filtered.length} producto{filtered.length === 1 ? '' : 's'}</span>
          </div>

          {filtered.length === 0 ? (
            <div className="empty">
              <p>No encontramos productos con ese filtro.</p>
              <button className="btn btn-secondary" onClick={() => { setQuery(''); setActiveCategory('Todos') }}>Limpiar filtros</button>
            </div>
          ) : (
            <div className="grid">
              {filtered.map((p) => (
                <ProductCard key={p.id} product={p} onOpen={setSelected} onAdd={addToCart} />
              ))}
            </div>
          )}
        </div>
      </section>

      <Benefits />
      <Contact />
      <Footer />

      <ProductModal product={selected} onClose={() => setSelected(null)} onAdd={addToCart} />
      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onRemove={removeFromCart}
        onClear={() => setCart([])}
      />

      <div className={`toast ${notice ? 'show' : ''}`} role="status" aria-live="polite">{notice}</div>
    </div>
  )
}
