import Brand from '../common/Brand'
import StoreBadges from '../common/StoreBadges'

const productLinks = [
  { label: 'Features', href: '#features' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'App Preview', href: '#app-preview' },
  { label: 'FAQ', href: '#faq' },
]

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__main">
          <div className="site-footer__brand">
            <Brand inverse />
            <p>
              A simpler place to plan your salary, understand your spending and build
              better financial habits.
            </p>
            <div className="social-labels" aria-label="Social destinations">
              <span>Instagram ↗</span>
              <span>LinkedIn ↗</span>
              <span>X ↗</span>
            </div>
          </div>
          <nav className="footer-directory" aria-label="Footer navigation">
            <div className="footer-link-group">
              <h2>Product</h2>
              {productLinks.map((link) => (
                <a key={link.href} href={link.href}>
                  {link.label}
                </a>
              ))}
            </div>
            <div className="footer-link-group">
              <h2>Company</h2>
              <span>About Us</span>
              <span>Contact</span>
            </div>
            <div className="footer-link-group">
              <h2>Legal</h2>
              <span>Privacy Policy</span>
              <span>Terms &amp; Conditions</span>
            </div>
          </nav>
        </div>
        <div className="site-footer__bottom">
          <p>© 2026 Monevo. All rights reserved.</p>
          <StoreBadges />
        </div>
      </div>
    </footer>
  )
}

export default Footer
