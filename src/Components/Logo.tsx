import { NavLink } from "react-router-dom";
import logo2 from "../assets/logo2.png";

export default function Logo() {
  return (
    <NavLink
      to="/"
      aria-label="Navigate to homepage"
      className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-highlight transition-transform duration-200"
    >
      <img
        src={logo2}
        alt="Vuyolwethu Dlamini logo"
        className="w-12 md:w-14 rounded-full bg-[#151610] dark:bg-transparent object-cover shadow-sm group-hover:scale-105 transition-transform duration-300"
        loading="lazy"
      />
    </NavLink>
  );
}
