import { useState } from 'react'
import { PRODUCTS } from '../data/products.js'

function StepBar({ step }) {
  const steps = ['Cart', 'Information', 'Payment', 'Confirmation']
  return (
    <div className="steps-bar">
      {steps.map((label, i) => {
        const isDone = (step === 1 && i === 0) || (step === 2 && i <= 1) || (step === 3 && i <= 3)
        const isActive = i === step - 1 && step !== 3
        const circleClass = isDone ? 'step-done' : isActive ? 'step-active' : 'step-pending'
        const lblClass = isDone ? 'lbl-done' : isActive ? 'lbl-active' : ''
        return (
          <div style={{ display: 'flex', flex: 1, alignItems: 'flex-start' }} key={label}>
            <div className="step-node">
              <div className={`step-circle ${circleClass}`}>
                {isDone ? (
                  <svg width="15" height="15" fill="none" stroke="#fff" strokeWidth="2.5" viewBox="0 0 24 24">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                ) : i + 1}
              </div>
              <div className={`step-node-label ${lblClass}`}>{label}</div>
            </div>
            {i < steps.length - 1 && <div className={`step-connector${isDone ? ' conn-done' : ''}`} />}
          </div>
        )
      })}
    </div>
  )
}

function OrderSummary({ cart, onChangeSize }) {
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0)
  const shipping = total >= 100 ? 0 : 9.99
  const tax = total * 0.13

  return (
    <div className="order-summary-box">
      <h3>Order Summary</h3>
      {cart.map((item, idx) => {
        const product = PRODUCTS.find(p => p.id === item.id)
        const availSizes = product ? product.size : [item.size]
        return (
          <div className="summary-cart-item" key={idx}>
            <img className="summary-cart-img" src={item.img} alt={item.name} />
            <div>
              <div className="summary-cart-name">{item.name}</div>
              <div className="summary-cart-meta">
                Size:
                <select
                  className="summary-size-select"
                  value={item.size}
                  onChange={(e) => onChangeSize(idx, e.target.value)}
                >
                  {availSizes.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
                &nbsp;·&nbsp; Qty {item.qty}
              </div>
              <div className="summary-cart-price">${(item.price * item.qty).toFixed(2)}</div>
            </div>
          </div>
        )
      })}
      <div style={{ marginTop: '.75rem' }}>
        <div className="summary-line"><span>Subtotal</span><span>${total.toFixed(2)}</span></div>
        <div className="summary-line"><span>Shipping</span><span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span></div>
        <div className="summary-line"><span>Tax (13%)</span><span>${tax.toFixed(2)}</span></div>
        <div className="summary-line summary-total"><span>Total</span><span>${(total + shipping + tax).toFixed(2)}</span></div>
      </div>
    </div>
  )
}

export default function CheckoutPage({ cart, onChangeSize, onOrderComplete, goPage }) {
  const [step, setStep] = useState(1)
  const [orderNum, setOrderNum] = useState('')
  const [info, setInfo] = useState({ firstName: '', lastName: '', email: '', address: '', city: '', province: '', postal: '' })
  const [pay, setPay] = useState({ card: '', cardName: '', exp: '', cvv: '' })

  const confirmOrder = () => {
    setOrderNum('FRG-' + (Math.floor(Math.random() * 90000) + 10000))
    onOrderComplete()
    setStep(3)
    window.scrollTo(0, 80)
  }

  return (
    <div className="page active">
      <div className="checkout-page-wrap">
        <div className="checkout-wrap">
          <StepBar step={step} />

          {step === 1 && (
            <div className="checkout-grid">
              <div className="form-section">
                <h3>Personal Information</h3>
                <div className="form-row-2">
                  <div className="fgroup">
                    <label>First Name</label>
                    <input placeholder="John" value={info.firstName} onChange={e => setInfo({ ...info, firstName: e.target.value })} />
                  </div>
                  <div className="fgroup">
                    <label>Last Name</label>
                    <input placeholder="Smith" value={info.lastName} onChange={e => setInfo({ ...info, lastName: e.target.value })} />
                  </div>
                </div>
                <div className="fgroup">
                  <label>Email</label>
                  <input type="email" placeholder="john@example.com" value={info.email} onChange={e => setInfo({ ...info, email: e.target.value })} />
                </div>
                <div className="fgroup">
                  <label>Address</label>
                  <input placeholder="123 Main Street" value={info.address} onChange={e => setInfo({ ...info, address: e.target.value })} />
                </div>
                <div className="form-row-2">
                  <div className="fgroup">
                    <label>City</label>
                    <input placeholder="Ottawa" value={info.city} onChange={e => setInfo({ ...info, city: e.target.value })} />
                  </div>
                  <div className="fgroup">
                    <label>Province</label>
                    <select value={info.province} onChange={e => setInfo({ ...info, province: e.target.value })}>
                      <option value="">Select...</option>
                      {['ON', 'QC', 'BC', 'AB', 'MB', 'SK', 'NS', 'NB'].map(p => <option key={p}>{p}</option>)}
                    </select>
                  </div>
                </div>
                <div className="fgroup" style={{ maxWidth: 180 }}>
                  <label>Postal Code</label>
                  <input placeholder="K1A 0A1" value={info.postal} onChange={e => setInfo({ ...info, postal: e.target.value })} />
                </div>
                <button className="btn btn-coral" style={{ marginTop: '.5rem' }} onClick={() => setStep(2)}>
                  Continue to Payment
                </button>
              </div>
              <OrderSummary cart={cart} onChangeSize={onChangeSize} />
            </div>
          )}

          {step === 2 && (
            <div className="checkout-grid">
              <div className="form-section">
                <h3>Payment</h3>
                <div className="fgroup">
                  <label>Card Number</label>
                  <input placeholder="1234 5678 9012 3456" value={pay.card} onChange={e => setPay({ ...pay, card: e.target.value })} />
                </div>
                <div className="fgroup">
                  <label>Name on Card</label>
                  <input placeholder="JOHN SMITH" value={pay.cardName} onChange={e => setPay({ ...pay, cardName: e.target.value })} />
                </div>
                <div className="form-row-2">
                  <div className="fgroup">
                    <label>Expiry Date</label>
                    <input placeholder="MM/YY" value={pay.exp} onChange={e => setPay({ ...pay, exp: e.target.value })} />
                  </div>
                  <div className="fgroup">
                    <label>CVV</label>
                    <input placeholder="123" value={pay.cvv} onChange={e => setPay({ ...pay, cvv: e.target.value })} />
                  </div>
                </div>
                <div className="btn-group" style={{ marginTop: '.5rem', flexWrap: 'wrap' }}>
                  <button className="btn btn-white" onClick={() => setStep(1)}>Back</button>
                  <button className="btn btn-coral" onClick={confirmOrder}>Confirm Order</button>
                </div>
              </div>
              <OrderSummary cart={cart} onChangeSize={onChangeSize} />
            </div>
          )}

          {step === 3 && (
            <div className="confirm-wrap">
              <div className="confirm-icon-circle">
                <svg width="36" height="36" fill="none" stroke="#fff" strokeWidth="2.5" viewBox="0 0 24 24">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <div className="confirm-title">Order Confirmed!</div>
              <p className="confirm-sub">
                Thank you for your purchase!<br/> A confirmation email will be sent shortly.
              </p>
              <div className="btn-group" style={{ justifyContent: 'center', flexWrap: 'wrap' }}>
                <button className="btn btn-coral" onClick={() => goPage('home')}>Continue Shopping</button>
                <button className="btn btn-white" onClick={() => goPage('survey')}>Leave a Review</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
