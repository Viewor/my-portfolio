import React, { useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { FaPaperPlane, FaDownload } from 'react-icons/fa';
import { motion } from 'framer-motion';
import AOS from 'aos';
import 'aos/dist/aos.css';

const CTAButtons = ({
  primaryLabel = "Start a Conversation",
  resumeLabel = "View My Journey",
  iconSize = 16,
  theme = "dark" // Accepts 'light' or 'dark'
}) => {
  useEffect(() => {
    AOS.init({ once: true });
  }, []);

  const isLight = theme === "light";

  const primaryBtnClass = `flex items-center justify-center gap-2 px-6 py-3 rounded-md border border-accent text-sm font-medium transition-all duration-300 
    ${isLight ? "bg-highlight text-ink hover:bg-warm" : "bg-highlight text-ink hover:bg-warm"}
    focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-accent`;

  const secondaryBtnClass = `flex items-center justify-center gap-2 px-6 py-3 rounded-md border border-accent text-sm font-medium transition-all duration-300 
    ${isLight ? "text-accent hover:bg-highlight hover:text-ink" : "text-accent hover:bg-highlight hover:text-ink"}
    focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-accent`;

  return (
    <motion.div
      className="mt-10 flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      data-aos="fade-up"
      data-aos-delay="200"
    >
      {/* Contact Button */}
      <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
        <NavLink
          to="/contact"
          className={primaryBtnClass}
          aria-label="Navigate to Contact Page"
        >
          <FaPaperPlane size={iconSize} />
          {primaryLabel}
        </NavLink>
      </motion.div>

      {/* Resume Button */}
      <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
        <a
          href="/resume.pdf"
          download
          className={secondaryBtnClass}
          aria-label="Download Resume"
        >
          <FaDownload size={iconSize} />
          {resumeLabel}
        </a>
      </motion.div>
    </motion.div>
  );
};

export default CTAButtons;
