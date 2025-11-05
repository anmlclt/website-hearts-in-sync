import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-links">
          <Link to="/terms" className="footer-link">Terms of Service</Link>
          <span className="footer-separator">|</span>
          <Link to="/privacy" className="footer-link">Privacy Policy</Link>
          <span className="footer-separator">|</span>
          <Link to="/support" className="footer-link">Support</Link>
        </div>
        <p className="footer-copyright">
          © {new Date().getFullYear()} Hearts in Sync. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

