import { useState } from "react";
import { Menu, X } from "lucide-react";
import "../css/Header.css"

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const navItems = [
    "Instructors",
    "Classes",
    "Schedule",
    "Pricing",
    "Reviews",
    "Studio",
    "Location",
    "FAQ",
  ];

  // Función para cerrar el menú y navegar
  const handleNavLinkClick = (item) => {
    setIsMenuOpen(false);
    // Nota: El navegador gestiona la navegación con el 'href'
    // window.location.hash = `#${item.toLowerCase()}`;
  };

  return (
    // Reemplaza clases de Tailwind por ".header"
    <header className="header">
      {/* Reemplaza 'container mx-auto px-6 py-4' por ".header-nav" */}
      <nav className="header-nav">
        {/* Reemplaza 'flex items-center justify-between' por ".header-content" */}
        <div className="header-content">
          
          {/* Logo - Reemplaza 'flex items-center gap-3' por ".header-logo" */}
          <div className="header-logo">
            {/* Si tienes un logo, descomenta y usa la clase ".header-logo-img" */}
            {/* <img src={logo} alt="Body & Mind Pilates" className="header-logo-img" /> */}
            
            {/* Reemplaza 'text-lg font-semibold text-foreground' por ".header-logo-text" */}
            <span className="header-logo-text">
              Body & Mind Pilates
            </span>
          </div>

          {/* Desktop Navigation - Reemplaza 'hidden lg:flex items-center gap-8' por ".header-desktop-nav" */}
          <div className="header-desktop-nav">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                // Reemplaza clases de Tailwind por ".header-nav-link"
                className="header-nav-link"
              >
                {item}
              </a>
            ))}
          </div>

          {/* Mobile Menu Button - Reemplaza 'lg:hidden p-2 text-foreground' por ".header-mobile-button" */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="header-mobile-button"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {/* Si el menú está abierto, se muestra. No hay clase CSS para el control de `isMenuOpen`, esto se hace con React. */}
        {isMenuOpen && (
          // Reemplaza 'lg:hidden pt-4 pb-2 space-y-2' por ".header-mobile-nav"
          <div className="header-mobile-nav">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                // Reemplaza clases de Tailwind por ".header-mobile-link"
                className="header-mobile-link"
                onClick={() => handleNavLinkClick(item)} // Usa la función corregida
              >
                {item}
              </a>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;