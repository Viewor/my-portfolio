import type { MouseEventHandler, ReactNode } from "react";
import { NavLink } from "react-router-dom";

interface NavItemProps {
  name: ReactNode; // allows plain text, icons, or JSX
  path: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
}

const NavItem = ({ name, path, onClick }: NavItemProps) => {
  return (
    <NavLink
      to={path}
      onClick={onClick}
      className={({ isActive }) =>
        `px-1 py-2 font-semibold transition-all duration-300 ease-out relative
         focus:outline-none focus-visible:ring-2 focus-visible:ring-highlight
         ${
           isActive
             ? "text-highlight after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-gradient-to-r after:from-gradient-from after:to-gradient-to"
             : "text-ink hover:text-highlight"
         }`
      }
    >
      <span className="relative">
        {name}
        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-gradient-from via-via-color to-gradient-to transition-all duration-300 group-hover:w-full"></span>
      </span>
    </NavLink>
  );
};

export default NavItem;
