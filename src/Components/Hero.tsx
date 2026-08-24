import { motion, type Variants } from "framer-motion";
import hero from "../assets/vuyo_profile.png";
import CTAButtons from "./CTAButtons";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa6";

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
      className="bg-bases text-ink min-h-[70vh] flex flex-col justify-center transition-colors duration-300 py-16 lg:py-24"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
          
          {/* Left Column: Content */}
          <motion.div variants={itemVariants} className="max-w-xl text-left space-y-6">
            <motion.div
              variants={itemVariants}
              className="inline-block px-4 py-2 bg-gradient-to-r from-gradient-from via-gradient-via to-gradient-to rounded-full text-bases text-sm font-semibold shadow-sm"
            >
              Full Stack Developer
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-primary dark:text-primary/80 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl leading-tight"
            >
              Hi, I'm{" "}
              <span className="bg-gradient-to-r from-gradient-from via-gradient-via to-gradient-to bg-clip-text text-transparent">
                Vuyolwethu
              </span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-accent text-lg sm:text-xl leading-relaxed"
            >
              I craft scalable, secure, and user-centered web applications that solve real-world problems.
            </motion.p>

            <motion.p
              variants={itemVariants}
              className="text-base text-ink opacity-90 leading-relaxed space-y-2"
            >
              I create modern, intuitive web experiences that prioritize usability and clarity. 
              I write clean, efficient, and maintainable code to ensure smooth performance.
            </motion.p>

            {/* CTA Action Buttons Component */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-4 pt-2">
              <CTAButtons theme="light" primaryLabel="View My Work" resumeLabel="Download CV" />
            </motion.div>

            {/* Social Links */}
            <motion.div variants={itemVariants} className="flex gap-4 pt-2">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-sand border border-border text-primary hover:bg-highlight hover:text-bases transition-all duration-300 shadow-sm"
                aria-label="GitHub Profile"
              >
                <FaGithub size={20} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-sand border border-border text-primary hover:bg-highlight hover:text-bases transition-all duration-300 shadow-sm"
                aria-label="LinkedIn Profile"
              >
                <FaLinkedin size={20} />
              </a>
              <a
                href="https://web.whatsapp.com/send?phone=0746609943"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-sand border border-border text-primary hover:bg-highlight hover:text-bases transition-all duration-300 shadow-sm"
                aria-label="WhatsApp Profile"
              >
                <FaWhatsapp size={20} />
              </a>
            </motion.div>
          </motion.div>

          {/* Right Column: Perfect Squared Rounded Image Frame */}
          <div className="flex justify-center lg:justify-end">
            <motion.div 
              variants={imageVariants}
              className="relative aspect-square w-full max-w-[400px] sm:max-w-[450px] lg:max-w-[500px]"
            >
              {/* Blur backdrop layer mimicking the glow feature from your original template */}
              <div className="absolute -inset-4 bg-gradient-to-r from-gradient-from via-gradient-via to-gradient-to rounded-full opacity-20 blur-2xl"></div>
              <div className="bg-sand border-4 border-sand relative h-full w-full overflow-hidden rounded-full shadow-xl">
                <motion.img
                  src={hero}
                  alt="Portrait of Vuyolwethu Dlamini"
                  className="h-full w-full object-cover object-center"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  loading="lazy"
                />
              </div>
            </motion.div>
          </div>

        </div>
      </div>

      {/* Stats Counter Row */}
      <div className="mx-auto max-w-7xl px-6 lg:px-8 w-full mt-20 lg:mt-28">
        <motion.div
          variants={itemVariants}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto text-center"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -5, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.05)" }}
              className="p-6 rounded-2xl bg-sand border border-border transition-colors duration-300"
            >
              <div className="text-3xl md:text-4xl font-bold text-highlight mb-2">
                {stat.value}
              </div>
              <div className="text-sm font-medium text-accent">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
};

export default HeroSection;
