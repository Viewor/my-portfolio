// src/Pages/Layout.jsx
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar.js";

const Layout = () => {
  return (
    <>
      <Navbar />
      <div className="pt-20 sm:pt-24 leading-tight sm:leading-normal">
        <Outlet />
      </div>
    </>
  );
};

export default Layout;
