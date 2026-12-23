import { Link } from 'react-router-dom';
import SeasonalLogo from './SeasonalLogo';
import { MapPinIcon, PhoneIcon, MailIcon } from './BetaIcons';
import { useBetaUi } from '../context/BetaUiContext';
import { FARM_INFO } from '../data/farmData';
import '../styles/footer.css';

function Footer() {
  const currentYear = new Date().getFullYear();
  const { isBeta, toggleBeta } = useBetaUi();

  if (isBeta) {
    return (
      <footer className="beta-footer">
        <div className="beta-container">
          <div className="beta-footer-grid">
            <div>
              <div className="beta-footer-brand">
                <SeasonalLogo className="beta-footer-brand-logo" />
                <div>
                  <div className="beta-footer-brand-title">{FARM_INFO.name}</div>
                  <span className="beta-brand-sub" style={{ color: 'rgba(231, 198, 126, 0.8)' }}>
                    {FARM_INFO.county}
                  </span>
                </div>
              </div>
              <p className="beta-footer-desc">
                Family-run sustainable grain and hay farm on Old Ridge Road in Beaverdam, Virginia—stewarding
                rolling Piedmont soils in the Pamunkey and Chesapeake Bay watershed.
              </p>
            </div>

            <div>
              <div className="beta-footer-col-title">Explore</div>
              <nav className="beta-footer-links" aria-label="Footer navigation">
                <Link to="/" className="beta-footer-link">Home</Link>
                <Link to="/about" className="beta-footer-link">About &amp; Heritage</Link>
                <Link to="/crops" className="beta-footer-link">Crops &amp; Calendar</Link>
                <Link to="/contact" className="beta-footer-link">Contact the Farm</Link>
              </nav>
            </div>

            <div>
              <div className="beta-footer-col-title">Farm Desk</div>
              <div className="beta-footer-links">
                <a
                  href={FARM_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="beta-footer-link"
                >
                  <MapPinIcon size={16} />
                  <span>{FARM_INFO.fullAddress}</span>
                </a>
                <a href={FARM_INFO.phoneHref} className="beta-footer-link">
                  <PhoneIcon size={16} />
                  <span>{FARM_INFO.phoneDisplay}</span>
                </a>
                <a href={`mailto:${FARM_INFO.email}`} className="beta-footer-link">
                  <MailIcon size={16} />
                  <span>{FARM_INFO.email}</span>
                </a>
              </div>
            </div>
          </div>

          <div className="beta-footer-bottom">
            <span>&copy; {currentYear} {FARM_INFO.name}. All rights reserved.</span>
            <button
              type="button"
              className="beta-daynight-toggle"
              onClick={toggleBeta}
            >
              Switch back to Classic UI
            </button>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-contact">
          <p>
            <span aria-hidden="true">📍</span>
            <span className="sr-only">Location:</span>{' '}
            <a
              href={FARM_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              14072 Old Ridge Road, Beaverdam, VA
            </a>
          </p>
          <p>
            <span aria-hidden="true">📞</span>
            <span className="sr-only">Phone:</span>{' '}
            <a href={FARM_INFO.phoneHref} className="footer-link">
              {FARM_INFO.phoneDisplay}
            </a>
          </p>
          <p>
            <span aria-hidden="true">✉️</span>
            <span className="sr-only">Email:</span>{' '}
            <a href={`mailto:${FARM_INFO.email}`} className="footer-link">
              {FARM_INFO.email}
            </a>
          </p>
        </div>

        <nav className="footer-nav" aria-label="Footer navigation">
          <Link to="/" className="footer-nav-link">Home</Link>
          <span className="footer-nav-sep" aria-hidden="true">|</span>
          <Link to="/about" className="footer-nav-link">About</Link>
          <span className="footer-nav-sep" aria-hidden="true">|</span>
          <Link to="/crops" className="footer-nav-link">Crops</Link>
          <span className="footer-nav-sep" aria-hidden="true">|</span>
          <Link to="/contact" className="footer-nav-link">Contact</Link>
        </nav>
      </div>

      <div className="footer-copy">
        &copy; {currentYear} Coatesville Farm. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
