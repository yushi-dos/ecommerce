import { PRODUCTS } from '../data/products.js'

export default function CartDrawer({ cart, isOpen, onClose, onRemove, onChangeSize, onCheckout }) {
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0)
  const count = cart.reduce((s, i) => s + i.qty, 0)

  return (
    <>
      <div className={`drawer-overlay${isOpen ? ' open' : ''}`} onClick={onClose} />
      <div className={`cart-drawer${isOpen ? ' open' : ''}`}>
        <div className="drawer-head">
          <span className="drawer-head-title">My Cart {count > 0 ? `(${count})` : ''}</span>
          <button className="close-btn" onClick={onClose}>
            <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
        <div className="drawer-body">
          {cart.length === 0 ? (
            <div className="empty-cart-msg">
              <svg width="52" height="52" fill="none" stroke="#EFE2C9" strokeWidth="1.5" viewBox="0 0 24 24">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 01-8 0" />
              </svg>
              <p>Your cart is empty.<br />Browse our collections!</p>
            </div>
          ) : (
            cart.map((item, i) => {
              const product = PRODUCTS.find(p => p.id === item.id)
              const availSizes = product ? product.size : [item.size]
              return (
                <div className="cart-item" key={i}>
                  <img className="cart-item-img" src={item.img} alt={item.name} />
                  <div className="cart-item-info">
                    <div className="cart-item-name">{item.name}</div>
                    <div className="cart-item-meta">
                      Size:
                      <select
                        className="cart-item-size-select"
                        value={item.size}
                        onChange={(e) => onChangeSize(i, e.target.value)}
                      >
                        {availSizes.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                      &nbsp;·&nbsp; Qty: {item.qty}
                    </div>
                    <div className="cart-item-price">${(item.price * item.qty).toFixed(2)}</div>
                  </div>
                  <button className="cart-item-remove" title="Remove" onClick={() => onRemove(i)}>
                    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <polyline points="3 6 5 6 21 6" />
                      <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a1 1 0 011-1h4a1 1 0 011 1v2" />
                    </svg>
                  </button>
                </div>
              )
            })
          )}
        </div>
        {cart.length > 0 && (
          <div className="drawer-foot">
            <div className="cart-total-row"><span>Total</span><span>${total.toFixed(2)}</span></div>
            <button className="btn btn-coral btn-full" onClick={onCheckout}>
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </>
  )
}
