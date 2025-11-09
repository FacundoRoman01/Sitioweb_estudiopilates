import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import "../css/Header.css";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Detectar scroll
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Links con ID de sección
  const navItems = [
    { name: "Instructores", id: "instructors" },
    { name: "Clases", id: "classes" },
    { name: "Horarios", id: "schedule" },
    { name: "Planes", id: "pricing" },
    { name: "Estudio", id: "studio" },
    { name: "Ubicación", id: "location" },
    { name: "FAQ", id: "faq" },
  ];

  // Scroll suave hacia la sección
  const handleNavLinkClick = (e, id) => {
    e.preventDefault();
    setIsMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header className={`header ${isScrolled ? "scrolled" : ""}`}>
      <nav className="header-nav">
        <div className="header-content">
          <div className="header-logo">
            <span className="header-logo-text">Body & Mind Pilates</span>
          </div>

          {/* Navegación desktop */}
          <div className="header-desktop-nav">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="header-nav-link"
                onClick={(e) => handleNavLinkClick(e, item.id)}
              >
                {item.name}
              </a>
            ))}
          </div>

          {/* Botón menú mobile */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="header-mobile-button"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

        {/* Menú móvil */}
        {isMenuOpen && (
          <div className="header-mobile-menu">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="header-mobile-link"
                onClick={(e) => handleNavLinkClick(e, item.id)}
              >
                {item.name}
              </a>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
