import { Link } from 'react-router-dom';
import './Navigation.css';
import mainLogo from '../assets/mainlogo.png';

export default function Navigation() {
  return (
    <nav className="navigation">
      <Link to="/" className="logo">
        <img src={mainLogo} alt="Hearts in Sync" className="logo-image" />
      </Link>
    </nav>
  );
}

