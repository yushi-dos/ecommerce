import { useState } from 'react'
import { STAR_LABELS } from '../data/products.js'

function StarRow({ value, onChange, onHoverChange }) {
  const [hover, setHover] = useState(0)
  const display = hover || value
  return (
    <div className="stars-row">
      {[1, 2, 3, 4, 5].map(n => (
        <button
          key={n}
          className="star-btn"
          onMouseEnter={() => { setHover(n); onHoverChange && onHoverChange(n) }}
          onMouseLeave={() => { setHover(0); onHoverChange && onHoverChange(0) }}
          onClick={() => onChange(n)}
          aria-label={`Star ${n}`}
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill={display >= n ? '#FF6244' : '#EFE2C9'}>
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </svg>
        </button>
      ))}
    </div>
  )
}

export default function SurveyPage({ goPage }) {
  const [overall, setOverall] = useState(0)
  const [overallHover, setOverallHover] = useState(0)
  const [products, setProducts] = useState(0)
  const [recommend, setRecommend] = useState('')
  const [liked, setLiked] = useState([])
  const [comments, setComments] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const toggleLiked = (item) => {
    setLiked(prev => prev.includes(item) ? prev.filter(x => x !== item) : [...prev, item])
  }

  const labelToShow = overallHover || overall

  return (
    <div className="page active">
      <div className="survey-page-wrap">
        {/* ESTABLISH CONNECTION: warm, personal header — not "fill out a form", but "help us grow together" */}
        <div className="page-header">
          <h1>Your Feedback</h1>
          <p className="page-header-sub">Your opinion matters to us. <br/>Tell us about your experience so we can keep getting better.</p>
        </div>
        <div className="survey-wrap">
          {!submitted ? (
            <div className="survey-card">
              <div className="survey-q">
                <label className="survey-q-label">1. How would you rate your overall experience on our site?</label>
                <StarRow value={overall} onChange={setOverall} onHoverChange={setOverallHover} />
                <div style={{ fontSize: '.78rem', color: 'var(--grey)', minHeight: '1.2em' }}>
                  {labelToShow > 0 ? STAR_LABELS[labelToShow] : ''}
                </div>
              </div>
              <div className="survey-q">
                <label className="survey-q-label">2. Are you satisfied with the quality of our products?</label>
                <StarRow value={products} onChange={setProducts} />
              </div>
              <div className="survey-q">
                <label className="survey-q-label">3. Would you recommend FORGE to a friend?</label>
                <div className="radio-chips">
                  {['Absolutely!', 'Probably', 'Maybe', 'No'].map(opt => (
                    <div
                      key={opt}
                      className={`radio-chip${recommend === opt ? ' radio-chip-active' : ''}`}
                      onClick={() => setRecommend(opt)}
                    >
                      {opt}
                    </div>
                  ))}
                </div>
              </div>
              <div className="survey-q">
                <label className="survey-q-label">4. What did you enjoy most? (select all that apply)</label>
                <div className="radio-chips">
                  {['Easy Navigation', 'Pricing', 'Product Quality', 'Site Speed', 'Photos & Descriptions'].map(opt => (
                    <div
                      key={opt}
                      className={`radio-chip${liked.includes(opt) ? ' radio-chip-active' : ''}`}
                      onClick={() => toggleLiked(opt)}
                    >
                      {opt}
                    </div>
                  ))}
                </div>
              </div>
              <div className="survey-q">
                <label className="survey-q-label">5. Any comments or suggestions for us?</label>
                <textarea
                  className="survey-textarea"
                  placeholder="Share your thoughts with us!"
                  value={comments}
                  onChange={e => setComments(e.target.value)}
                />
              </div>
              <button className="btn btn-coral btn-full" onClick={() => setSubmitted(true)}>
                Submit My Review
              </button>
            </div>
          ) : (
            <div className="survey-card survey-success">
              <h2>Thank You!</h2>
              <p>Your feedback helps us improve your shopping experience.<br/> We truly appreciate it!</p>
              <button className="btn btn-coral" onClick={() => goPage('home')}>Back to Shop</button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
