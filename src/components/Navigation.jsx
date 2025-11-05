import { Link } from 'react-router-dom';
import './Navigation.css';

export default function Navigation() {
  return (
    <nav className="navigation">
      <Link to="/" className="logo">
        Hearts in Sync
      </Link>
    </nav>
  );
}

