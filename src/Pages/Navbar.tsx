import { useState, useEffect } from "react";
import Logo from "../Components/Logo.js";
import NavItem from "../Components/NavItem.js";
import MobileMenu from "../Components/MobileMenu.js";
import ThemeToggle from "../Components/ThemeToggle.js";

function Navbar() {
  const [isNavOpen, setIsNavOpen] = useState(false);

  useEffect(() => {
    const elements = document.querySelectorAll(".fade-in-up");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fadeInUp");
          }
        });
      },
      { threshold: 0.1 }
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Portfolio", path: "/projects" },
    { name: "Services", path: "/services" },
    { name: "About Me", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <div className="bg-bases text-ink text-sm sm:text-base">
      <nav
        className="fixed top-0 w-full z-50 bg-white/80 dark:bg-bases backdrop-blur-lg shadow-sm border-b border-border"
        data-aos="fade-down"
        role="navigation"
        aria-label="Main navigation">
        <div className="flex justify-between items-center px-4 sm:px-6 md:px-8 py-4 max-w-7xl mx-auto">
          <Logo />

          <div className="hidden lg:flex items-center space-x-8">
            <ul className="flex space-x-8 items-center">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <NavItem
                    name={link.name}
                    path={link.path}
                    // className="text-ink hover:text-highlight transition-all duration-300 font-medium relative group"
                  />
                </li>
              ))}
            </ul>

            <ThemeToggle />
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center space-x-4 lg:hidden">
            <ThemeToggle />
            <button
              onClick={() => setIsNavOpen(!isNavOpen)}
              className="group flex flex-col justify-center items-center space-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-highlight transition-transform duration-300"
              aria-label="Toggle mobile menu"
              aria-expanded={isNavOpen}
              aria-controls="mobile-menu" >
              <span className="block h-0.5 w-6 bg-accent rounded transform transition-transform duration-200 group-hover:scale-x-110" />
              <span className="block h-0.5 w-6 bg-accent rounded transform transition-transform duration-200 group-hover:scale-x-110" />
              <span className="block h-0.5 w-6 bg-accent rounded transform transition-transform duration-200 group-hover:scale-x-110" />
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        <MobileMenu
          isOpen={isNavOpen}
          onClose={() => setIsNavOpen(false)}
          navLinks={navLinks}
        />
      </nav>
    </div>
  );
}

export default Navbar;
