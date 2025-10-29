import { motion } from "framer-motion";
import { FaInstagram, FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

const socialLinks = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/vuyolwethu_dlamini",
    icon: <FaInstagram size={20} />,
  },
  {
    label: "GitHub",
    href: "https://github.com/viewor",
    icon: <FaGithub size={20} />,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/vuyolwethu-dlamini-bb6178180/",
    icon: <FaLinkedin size={20} />,
  },
  {
    label: "Email",
    href: "mailto:vuyo@example.com",
    icon: <FaEnvelope size={20} />,
  },
];

const Footer = () => {
  return (
    <footer className="bg-sand border-t border-border text-ink py-12 px-6" data-aos="fade-up">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          {/* Developer Info */}
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold text-primary mb-2">Vuyolwethu Dlamini</h3>
            <p className="text-sm text-accent">Full Stack Developer</p>
          </div>

          {/* Social Icons */}
          <motion.div
            className="flex gap-4 pt-4 flex-wrap justify-center md:justify-end"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={itemVariants}
          >
            {socialLinks.map((link, index) => (
              <a
                key={index}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.label}
                className="group p-3 rounded-full bg-sand hover:bg-highlight hover:text-white transition-all duration-300"
              >
                <div className="text-accent group-hover:text-white transition-colors duration-300">
                  {link.icon}
                </div>
              </a>
            ))}
          </motion.div>
        </div>

        {/* Footer Note */}
        <div className="mt-8 pt-8 border-t border-border text-center">
          <p className="text-sm text-accent">
            &copy; 2025 Vuyolwethu Dlamini. Built with React, Tailwind CSS, and Framer Motion.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
