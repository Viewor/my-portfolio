// App.jsx
import { useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import { ThemeProvider } from './Components/ThemeContext.jsx';

// Pages
import Layout from "./Pages/Layout";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Projects from "./Pages/Projects";
import Contact from "./Pages/Contact";
import NoPage from "./Pages/NoPage";
import Footer from "./Pages/Footer";
import BackToTop from "./Pages/BackToTop";
import Services from "./Pages/Services.js";

function App() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    AOS.init({
      duration: 800,
      once: true,
      easing: "ease-out-cubic",
      offset: 50,
    });

    // Dynamically set theme color for mobile browsers
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) themeMeta.setAttribute("content", "#387B66");
  }, []);

  return (
    <ThemeProvider>
    <div
      className="min-h-screen bg-bases text-primary font-sans subpixel-antialiased text-sm sm:text-[16px] flex flex-col px-2 sm:px-4 pb-4 leading-tight sm:leading-normal scroll-smooth select-none"
      data-aos="fade-in"
    >
      <div className="flex-1" data-aos="fade-up">
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="about" element={<About />} />
              <Route path="projects" element={<Projects />} />
              <Route path="services" element={<Services />} />
              <Route path="contact" element={<Contact />} />
              <Route path="*" element={<NoPage />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </div>

      <BackToTop />

      <hr
        className="border-t border-primary mb-4 transition-all duration-500 ease-in-out"
        data-aos="zoom-in"
      />

      <Footer data-aos="fade-up" />
    </div>
    </ThemeProvider>
  );
}

export default App;
