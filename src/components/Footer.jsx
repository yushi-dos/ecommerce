export default function Footer({ goPage, filterCat }) {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <span className="footer-brand-text">FORGE</span>
          <p className="footer-tagline">High-performance athletic wear for athletes who give everything.</p>
        </div>
        <div className="footer-col">
          <h4>Shop</h4>
          <a onClick={() => goPage('shop')}>Full Collection</a>
          <a onClick={() => filterCat('shorts')}>Men</a>
          <a onClick={() => filterCat('leggings')}>Women</a>
          <a onClick={() => goPage('shop')}>Sale</a>
        </div>
        <div className="footer-col">
          <h4>Help</h4>
          <a>Shipping &amp; Returns</a>
          <a>Size Guide</a>
          <a>FAQ</a>
          <a onClick={() => goPage('survey')}>Contact Us</a>
        </div>
        <div className="footer-col">
          <h4>Follow Us</h4>
          <a>Instagram</a>
          <a>TikTok</a>
          <a>YouTube</a>
          <a>Facebook</a>
        </div>
      </div>
      <div className="footer-bottom">
        © 2026 FORGE Activewear. All rights reserved. &nbsp;|&nbsp; Privacy Policy &nbsp;|&nbsp; Terms of Use
      </div>
    </footer>
  )
}
