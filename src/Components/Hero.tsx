import { motion, type Variants } from "framer-motion";
import hero from "../assets/vuyo.jpg";
import CTAButtons from "./CTAButtons";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const HeroSection = () => {
  // Animation Variants
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const imageVariants: Variants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  // Stats data
  const stats = [
    { value: "5+", label: "Years Experience" },
    { value: "50+", label: "Projects Completed" },
    { value: "30+", label: "Happy Clients" },
    { value: "100%", label: "Satisfaction Rate" },
  ];

  return (
    <motion.section
      className="mx-auto mb-20 px-4 sm:px-6 lg:px-8 py-20 md:py-32"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <motion.div variants={itemVariants} className="space-y-6">
          <motion.div
            variants={itemVariants}
            className="inline-block px-4 py-2 bg-gradient-to-r from-gradient-from via-via-color to-gradient-to rounded-full text-white text-sm font-semibold"
          >
            Full Stack Developer
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-5xl sm:text-6xl lg:text-7xl font-bold text-primary leading-tight"
          >
            Hi, I'm{" "}
            <span className="bg-gradient-to-r from-gradient-from via-via-color to-gradient-to bg-clip-text text-transparent">
              Vuyolwethu
            </span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-xl sm:text-2xl text-accent leading-relaxed"
          >
            I craft scalable, secure, and user-centered web applications that
            solve real-world problems.
          </motion.p>

          <motion.p
            variants={itemVariants}
            className="text-base sm:text-lg text-ink leading-relaxed"
          >I create modern, intuitive web experiences that prioritize usability and clarity.
            I write clean, efficient, and maintainable code to ensure smooth performance.
            My goal is to build scalable, reliable applications that solve real-world problems.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div variants={itemVariants} className="flex flex-wrap gap-4 pt-4">
            <CTAButtons theme="light" primaryLabel="View My Work" resumeLabel="Download CV" />
          </motion.div>

          {/* Social Links */}
          <motion.div variants={itemVariants} className="flex gap-4 pt-4">
            <a
              href="https://github.com/viewor"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-sand hover:bg-highlight hover:text-white transition-all duration-300"
              aria-label="GitHub Profile"
            >
              <FaGithub size={20} />
            </a>
            <a
              href="https://linkedin.com/in/vuyolwethu-dlamini"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-sand hover:bg-highlight hover:text-white transition-all duration-300"
              aria-label="LinkedIn Profile"
            >
              <FaLinkedin size={20} />
            </a>
            <a
              href="https://x.com/Vieworlwe2"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-sand hover:bg-highlight hover:text-white transition-all duration-300"
              aria-label="Twitter Profile"
            >
              <FaXTwitter size={20} />
            </a>
          </motion.div>
        </motion.div>

        {/* Right Image */}
        <motion.div variants={imageVariants} className="relative hidden lg:flex justify-center lg:justify-end">
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-gradient-from via-via-color to-gradient-to rounded-2xl opacity-20 blur-2xl"></div>
            <motion.img
              src={hero}
              alt="Portrait of Vuyolwethu Dlamini"
              className="relative w-full max-w-md h-auto rounded-2xl shadow-2xl object-cover border-4 border-sand"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
              loading="lazy"
            />
          </div>
        </motion.div>
      </div>

      {/* Stats Section */}
      <motion.div
        variants={itemVariants}
        className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto text-center"
      >
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            whileHover={{ y: -5 }}
            className="p-6 rounded-xl bg-sand border border-border"
          >
            <div className="text-3xl md:text-4xl font-bold text-highlight mb-2">
              {stat.value}
            </div>
            <div className="text-sm text-accent">{stat.label}</div>
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  );
};

export default HeroSection;
