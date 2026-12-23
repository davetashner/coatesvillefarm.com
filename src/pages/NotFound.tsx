import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import Picture from '../components/Picture';
import SeasonalLogo from '../components/SeasonalLogo';
import { useBetaUi } from '../context/BetaUiContext';

export default function NotFound() {
  const { isBeta } = useBetaUi();

  if (isBeta) {
    return (
      <div className="beta-notfound">
        <Helmet>
          <title>Page Not Found | Coatesville Farm</title>
          <meta name="description" content="The page you are looking for could not be found." />
        </Helmet>
        <SeasonalLogo className="beta-crest-logo" />
        <span className="beta-eyebrow" style={{ marginTop: '1.5rem' }}>
          404 · Off Old Ridge Road
        </span>
        <h1 className="beta-page-title" style={{ marginBottom: '0.75rem' }}>
          Page Not Found
        </h1>
        <p className="beta-page-lead" style={{ maxWidth: '34rem' }}>
          Sorry, we couldn&rsquo;t find that page. It may have moved past the pasture gate—try one
          of these trails back to the farm.
        </p>
        <nav aria-label="Suggested pages" className="beta-notfound-links">
          <Link to="/" className="beta-btn beta-btn-primary">Home</Link>
          <Link to="/about" className="beta-btn beta-btn-outline">About Us</Link>
          <Link to="/crops" className="beta-btn beta-btn-outline">Our Crops</Link>
          <Link to="/contact" className="beta-btn beta-btn-outline">Contact Us</Link>
        </nav>
      </div>
    );
  }

  return (
    <div className="page" style={{ textAlign: 'center' }}>
      <Helmet>
        <title>Page Not Found | Coatesville Farm</title>
        <meta name="description" content="The page you are looking for could not be found." />
      </Helmet>
      <Picture
        src="/assets/img/logo.png"
        alt="Coatesville Farm logo"
        style={{ width: '120px', marginBottom: '1rem', display: 'inline-block' }}
      />
      <h2 className="page-title">Page Not Found</h2>
      <p>
        Sorry, we couldn&rsquo;t find that page. It may have been moved or no longer exists.
      </p>
      <p>Here are some places you can go instead:</p>
      <nav aria-label="Suggested pages">
        <ul style={{ listStyle: 'none', padding: 0 }}>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About Us</Link></li>
          <li><Link to="/crops">Our Crops</Link></li>
          <li><Link to="/contact">Contact Us</Link></li>
        </ul>
      </nav>
    </div>
  );
}
