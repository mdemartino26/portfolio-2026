import React from "react";
import { useTranslation } from "react-i18next";
import Logo from "../../components/Logo/Logo";
import { Link } from "react-router-dom";
import "./styles.css";

const Navbar = () => {
  const { i18n, t } = useTranslation();

  const toggleLanguage = () => {
    const newLang = i18n.language === "es" ? "en" : "es";
    i18n.changeLanguage(newLang);
  };

  const navLinks = [
    
    { name: "Proyectos", path: "/proyectos" },
    { name: "Educacion", path: "/educacion" },
    { name: "Experiencia", path: "/experiencia" },
    { name: "Contacto", path: "/contacto" },
  ];

  return (
    <nav className="nav-gral">
      <section>
        <Logo></Logo>
      </section>

      <ul className="nav-list">
        {navLinks.map((link, index) => (
          <li key={index} className="nav-item">
            <Link
              to={link.path}
              className={`nav-link ${link.name.toLowerCase()}`}
            >
              {link.name}
            </Link>
          </li>
        ))}
      </ul>

      <button
        onClick={toggleLanguage}
        className="lang-button"
        
      >
        {t("change_lang")}
      </button>
    </nav>
  );
};

export default Navbar;
