import { PRODUCTS } from '../data/products.js'
import ProductCard from '../components/ProductCard.jsx'
import Footer from '../components/Footer.jsx'

export default function HomePage({ goPage, filterCat, onOpenProduct, onQuickAdd }) {
  const featured = PRODUCTS.filter(p => p.tag === 'BEST-SELLER' || p.tag === 'NEW').slice(0, 4)

  const categories = [
    { name: 'Leggings', cat: 'leggings', img: 'https://cdn.shopify.com/s/files/1/2446/8477/files/images-SeamlessRunningLeggingGSDuskPurpleGSWalnutMauveB6B7U_PCM5_0057_V2_1920x.jpg?v=1771353246' },
    { name: 'T-Shirts', cat: 't-shirts', img: 'https://ca.gymshark.com/_next/image?url=https%3A%2F%2Fimages.ctfassets.net%2Fwl6q2in9o7k3%2F2xuvOoz01CWyhkIWZalCQB%2F6b0128666ce3f23c2afeb38ca6033295%2FSeasonal-Ecom-PLP_-_Link_Card_-_26641510.jpeg&w=1920&q=75' },
    { name: 'Shorts', cat: 'shorts', img: 'https://ca.gymshark.com/_next/image?url=https%3A%2F%2Fimages.ctfassets.net%2Fwl6q2in9o7k3%2F1qJAwU2LTAedKXTEkSry50%2F7b6271d84d7867705a60341b34a63409%2FSoftSculpt-Ecom-PLP_Link_Card_-_24474078.jpeg&w=1920&q=75' },
    { name: 'Hoodies', cat: 'hoodies', img: 'https://ca.gymshark.com/_next/image?url=https%3A%2F%2Fimages.ctfassets.net%2Fwl6q2in9o7k3%2F3RMQx4vrGalzIt7COAne16%2F420bd9f33024909709f6a060ab4936bb%2FSoftSculpt-Ecom-PLP_Link_Card_-_24597950.jpeg&w=1920&q=75' },
    { name: 'Sports Bras', cat: 'bras', img: 'https://cdn.shopify.com/s/files/1/2446/8477/files/EnergisedSeamlessEyeletSportsBraGSIndigoPurpleB3B2Q_PCKZ_6490_9d5baef5-8bd9-4b2b-987d-1d8576bccfe9_1920x.jpg?v=1779282651' },
  ]

  return (
    <div className="page active">

      {/* ── HERO
           COMMUNICATION GOAL 1 — INCITE ACTION
           Promotional, urgent language ("Up to 30% off", "Shop Now") designed
           to drive the user immediately toward a purchase. */}
      <section className="hero">
        <div className="hero-bg-img" />
        <div className="hero-slash" />
        <div className="hero-content">
          <div className="eyebrow">Summer Sale — Up to 30% off</div>
          <h1>Forge<br />your<br /><span>potential.</span></h1>
          <p>
            Don't miss our biggest sale of the season. Premium athletic wear, now at prices that push you've never seen before.
          </p>
          <div className="btn-group">
            {/* Primary CTA — direct, action-oriented */}
            <button className="btn btn-coral" onClick={() => goPage('shop')}>Shop the Sale</button>
            <button className="btn btn-outline-dark" onClick={() => goPage('shop')}>Explore the Collection</button>
          </div>
        </div>
      </section>

      {/* ── BEST SELLERS
           COMMUNICATION GOAL 2 — INFORM
           Informative section: product names, categories, prices, and sale
           badges give users the factual information they need to make decisions. */}
      <section className="section">
        <div className="container">
          <div className="sec-eyebrow">Customer Picks</div>
          <div className="sec-title">Best Sellers</div>
          <p className="sec-desc">
            Our most-loved styles.<br/>
            Each piece is built with high-performance fabrics designed to move with you.
          </p>
          <div className="products-grid">
            {featured.map(p => (
              <ProductCard key={p.id} product={p} onOpen={onOpenProduct} onQuickAdd={onQuickAdd} />
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
            <button className="btn btn-dark" onClick={() => goPage('shop')}>View Full Collection</button>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--peach)', padding: '3rem 2.5rem' }}>
        <div className="container">
          <div className="pillars-grid">
            <div className="pillar">
              <div className="pillar-title">Fabrics Performance</div>
              <p className="pillar-desc">Every item uses flexible, quick drying material engineered for high-intensity training. You stay dry while we handle the rest.</p>
            </div>
            <div className="pillar">
              <div className="pillar-title">Precision Fit</div>
              <p className="pillar-desc">Our pieces are cut to move with your body, not against it. Sizes XS to XXL with detailed size guides available for every product.</p>
            </div>
            <div className="pillar">
              <div className="pillar-title">Built to Last</div>
              <p className="pillar-desc">We use durable and responsibly sourced materials. Less waste, more wear with materials that goes the distance alongside your training.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── CATEGORIES — INFORM + INCITE ACTION
           Lets users navigate by category — informs them of what's available,
           and the tile layout invites clicks (action). */}
      <section className="section">
        <div className="container">
          <div className="sec-eyebrow">Find Your Fit</div>
          <div className="sec-title">Shop by Category</div>
          <div className="cat-grid">
            {categories.map(c => (
              <div className="cat-tile" key={c.cat} onClick={() => filterCat(c.cat)}>
                <img src={c.img} alt={c.name} loading="lazy" />
                <div className="cat-tile-label">{c.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SURVEY CTA
           COMMUNICATION GOAL 3 — ESTABLISH CONNECTION
           Warm, first-person, inclusive language ("We'd love to hear from you",
           "your voice", "together") to build a relationship and encourage users
           to complete the survey. Uses an interrogative and personal tone. */}
      <section className="section section-dark">
        <div className="container">
          <div className="survey-cta">
            <div className="sec-title sec-title-white">We'd love to hear from you.</div>
            <p className="survey-cta-text">
              How was your experience today? Whether it was your first visit or your tenth,
              your voice helps us grow. Share what you loved, what could be better and
              together we'll make FORGE the brand you deserve.
            </p>
            {/* Engaging, positive CTA — not transactional */}
            <button className="btn btn-coral" onClick={() => goPage('survey')}>Share My Experience</button>
          </div>
        </div>
      </section>

      <Footer goPage={goPage} filterCat={filterCat} />
    </div>
  )
}
