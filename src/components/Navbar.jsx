export default function Navbar({ page, goPage, cartCount, openCart }) {
  return (
    <nav className="nav">
      <div className="nav-logo" onClick={() => goPage('home')}>
        <span className="nav-logo-text">FORGE</span>
      </div>
      <ul className="nav-links">
        <li><a className={page === 'home' ? 'active-nav' : ''} onClick={() => goPage('home')}>Home</a></li>
        <li><a className={page === 'shop' ? 'active-nav' : ''} onClick={() => goPage('shop')}>Shop</a></li>
        <li><a className={page === 'survey' ? 'active-nav' : ''} onClick={() => goPage('survey')}>Feedback</a></li>
      </ul>
      <div className="nav-right">
        <button className="nav-icon-btn" title="Search" onClick={() => goPage('shop')}>
          <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </button>
        <button className="nav-icon-btn" title="Cart" onClick={openCart}>
          <svg width="21" height="21" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
            <line x1="3" y1="6" x2="21" y2="6" />
            <path d="M16 10a4 4 0 01-8 0" />
          </svg>
          {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </button>
      </div>
    </nav>
  )
}
