
import { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import "../styles/Header.css";

function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const menuButtonRef = useRef(null);
  const closeButtonRef = useRef(null);

  const closeMenu = () => setIsOpen(false);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        closeMenu();
      }

      if (event.key === "Tab") {
        const sidebar = document.getElementById("site-navigation");
        const focusable = sidebar?.querySelectorAll(
          'a[href], button:not([disabled])'
        );

        if (!focusable?.length) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      menuButtonRef.current?.focus();
    };
  }, [isOpen]);

  return (
    <>
      <header className="site-header">
        <Link to="/" className="site-logo" onClick={closeMenu}>
          <span>LA MAISON LIBANAISE</span>
          <small>RESTAURANT TRADITIONNEL</small>
        </Link>


        <button
          ref={menuButtonRef}
          className={`menu-toggle ${isOpen ? "menu-open" : ""}`}
          type="button"
          aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={isOpen}
          aria-controls="site-navigation"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span></span>
          <span></span>
      </button>

      </header>

      <div
        className={`menu-backdrop ${isOpen ? "visible" : ""}`}
        onClick={closeMenu}
        aria-hidden="true"
      />

      <nav
        id="site-navigation"
        className={`sidebar ${isOpen ? "sidebar-open" : ""}`}
        aria-label="Navigation principale"
        aria-modal="true"
        role="dialog"
        inert={!isOpen}
      >
        <button
          ref={closeButtonRef}
          className="sidebar-close"
          type="button"
          onClick={closeMenu}
          aria-label="Fermer le menu"
        >
          &times;
        </button>

        <div className="sidebar-links">
          <NavLink to="/" end onClick={closeMenu}>
            Accueil
          </NavLink>
          <NavLink to="/menu" onClick={closeMenu}>
            Notre Carte
          </NavLink>
          <NavLink to="/location" onClick={closeMenu}>
            Localisation
          </NavLink>
          <NavLink to="/contact" onClick={closeMenu}>
            Contact
          </NavLink>
        </div>

        <p className="sidebar-tagline">
          NOTRE MAISON, VOTRE TABLE
        </p>
      </nav>
    </>
  );
}

export default Header;
