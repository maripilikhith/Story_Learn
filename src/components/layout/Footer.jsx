import { memo } from 'react';
import { Link } from 'react-router-dom';

const FOOTER_COLS = [
  {
    heading: 'Help Center',
    links: ['Help Center', 'Gift Cards', 'Media Center'],
  },
  {
    heading: 'Company',
    links: ['Investor Relations', 'Jobs', 'Press Room'],
  },
  {
    heading: 'Legal',
    links: ['Privacy Policy', 'Terms of Use', 'Legal Notices'],
  },
  {
    heading: 'Account',
    links: ['Cookie Preferences', 'Corporate Info', 'Contact Us'],
  },
];

function GlobeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  );
}

function TwitterIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.747l7.73-8.835L1.254 2.25H8.08l4.259 5.63L18.244 2.25Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function YoutubeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
      <polygon points="9.75,15.02 15.5,12 9.75,8.98 9.75,15.02" fill="#0a0a0a" />
    </svg>
  );
}

const Footer = memo(function Footer() {
  return (
    <footer className="footer-root">
      {/* Top separator glow */}
      <div className="footer-glow-line" />

      <div className="footer-inner">
        {/* ── Brand row ────────────────────────────────────── */}
        <div className="footer-brand-row">
          <div>
            <span className="footer-logo">STORYLEARN</span>
            <p className="footer-tagline">Master knowledge through story.</p>
          </div>

          {/* Social icons */}
          <div className="footer-socials">
            {[
              { icon: <GlobeIcon />, label: 'Website' },
              { icon: <TwitterIcon />, label: 'Twitter' },
              { icon: <InstagramIcon />, label: 'Instagram' },
              { icon: <YoutubeIcon />, label: 'YouTube' },
            ].map(({ icon, label }) => (
              <button key={label} className="footer-social-btn" aria-label={label}>
                {icon}
              </button>
            ))}
          </div>
        </div>

        {/* ── Link columns ──────────────────────────────────── */}
        <div className="footer-columns">
          {FOOTER_COLS.map((col) => (
            <div key={col.heading} className="footer-col">
              <h3 className="footer-col-heading">{col.heading}</h3>
              {col.links.map((l) => (
                <Link key={l} to="#" className="footer-link">
                  {l}
                </Link>
              ))}
            </div>
          ))}
        </div>

        {/* ── Bottom bar ───────────────────────────────────── */}
        <div className="footer-bottom">
          <p className="footer-copyright">
            © 2024 StoryLearn Inc. All rights reserved.
          </p>
          <div className="footer-bottom-links">
            <Link to="#" className="footer-bottom-link">Privacy</Link>
            <span className="footer-dot">·</span>
            <Link to="#" className="footer-bottom-link">Terms</Link>
            <span className="footer-dot">·</span>
            <Link to="#" className="footer-bottom-link">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
});

export default Footer;
