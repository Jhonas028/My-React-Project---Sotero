import { useState, useEffect } from "react";
import appleTouchIcon from "../assets/images/apple-touch-icon.webp";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  return (
    <header className="py-7 fixed shadow-md w-full z-50">
      <div className="container">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <img className="size-8" src={appleTouchIcon} alt="MyApp logo" />
            <span className="text-xl font-bold">MyApp</span>
          </div>

          {/* Nav — controlled by .headerNav ul and .open via your CSS */}
          <nav className="headerNav">
            <ul className={isOpen ? "open" : ""}>
              <li>
                <a href="#home">Home</a>
              </li>
              <li>
                <a href="#about">About</a>
              </li>
              <li>
                <a href="#services">Services</a>
              </li>
              <li>
                <a href="#contact">Contact</a>
              </li>
              <li>
                <button
                  onClick={() => setIsDark(!isDark)}
                  aria-label="Toggle theme"
                >
                  {isDark ? "☀️" : "🌙"}
                </button>
              </li>
            </ul>
          </nav>

          {/* Hamburger — shown/hidden via .toggleMenu CSS */}
          <div
            className={`toggleMenu ${isOpen ? "open" : ""}`}
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </div>

          {/* Overlay — shown via .transparent.open CSS */}
          <div
            className={`transparent ${isOpen ? "open" : ""}`}
            onClick={() => setIsOpen(false)}
          />
        </div>
      </div>
    </header>
  );
};

export default Header;
