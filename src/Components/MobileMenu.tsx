import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import vuyo from "../assets/vuyo_a.png";
import Logo from "./Logo.js";
import NavItem from "./NavItem.js";

type NavLink = {
  name: string;
  path: string;
};

type SocialIcon = {
  label: string;
  href: string;
  svg: React.ReactNode;
};

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  navLinks?: NavLink[];
  socialIcons?: SocialIcon[];
}

export default function MobileMenu({
  isOpen,
  onClose,
  navLinks = [],
  socialIcons = [],
}: MobileMenuProps) {
  useEffect(() => {
    AOS.init({ duration: 600, once: true });
    document.body.style.overflow = isOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
      AOS.refreshHard();
    };
  }, [isOpen]);

  return (
    <div
      className={`fixed inset-0 z-50 transition-opacity duration-300 ${isOpen ? "block" : "hidden"}`}
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation menu"
    >
      {/* Backdrop Overlay */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-300"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Slide-In Panel */}
      <div
        className={`relative h-screen w-[95%] max-w-xs transition-transform duration-300 ease-in-out
        ${isOpen ? "translate-x-0" : "-translate-x-full"} bg-sand dark:bg-slate-900 text-ink px-4 py-6 shadow-xl`}
      >
        {/* Header */}
        <div className="flex justify-between items-center mb-6" data-aos="fade-down">
          <Logo />
          <button
            onClick={onClose}
            aria-label="Close menu"
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-highlight"
          >
            <svg
              className="h-8 w-8 text-accent"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Profile Image */}
        <div className="text-center mb-6" data-aos="fade-up">
          <div className="border border-accent/30 w-20 mx-auto rounded-full overflow-hidden shadow-sm">
            <img
              src={vuyo}
              alt="Vuyolwethu Dlamini"
              className="w-full h-full object-cover rounded-full"
              loading="lazy"
            />
          </div>
          <span className="block mt-2 font-semibold text-lg text-primary">Vuyolwethu Dlamini</span>
        </div>

        <hr className="border-t border-accent/30 mb-6" />

        {/* Navigation Items */}
        <ul
          className="flex flex-col items-center space-y-4"
          data-aos="fade-right"
          data-aos-delay="100"
        >
          {navLinks.length > 0 ? (
            navLinks.map((link) => (
              <li key={link.name}>
                <NavItem name={link.name} path={link.path} onClick={onClose} />
              </li>
            ))
          ) : (
            <li className="text-accent">No links available</li>
          )}
        </ul>

        {/* Social Icons */}
        {socialIcons.length > 0 && (
          <div
            className="flex justify-center gap-4 mt-12"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            {socialIcons.map((icon) => (
              <a
                key={icon.label}
                href={icon.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={icon.label}
              >
                <div className="w-10 h-10 border border-accent/30 rounded-full flex items-center justify-center text-primary hover:text-highlight hover:border-highlight transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-highlight">
                  {icon.svg}
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
