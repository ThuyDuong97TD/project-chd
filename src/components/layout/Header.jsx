import { Link } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import '../../styles/Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          <div className="logo-icon">✦</div>
          <span className="logo-text">Cung hoàng đạo</span>
        </Link>

        <nav className="nav-desktop">
          <Link to="/" className="nav-link">Trang chủ</Link>
          
          <div className="nav-dropdown">
            <button className="dropdown-toggle">
              Cung mặt trời
              <ChevronDown size={16} />
            </button>
          </div>
          
          <div className="nav-dropdown">
            <button className="dropdown-toggle">
              Cung mặt trăng
              <ChevronDown size={16} />
            </button>
          </div>
        </nav>

        <button
          className="menu-toggle"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {isMenuOpen && (
        <div className="header-container">
          <nav className="nav-mobile">
            <Link to="/" className="nav-link" onClick={() => setIsMenuOpen(false)}>
              Trang chủ
            </Link>
            <Link to="/sun-sign" className="nav-link" onClick={() => setIsMenuOpen(false)}>
              Cung mặt trời
            </Link>
            <Link to="/moon-sign" className="nav-link" onClick={() => setIsMenuOpen(false)}>
              Cung mặt trăng
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;