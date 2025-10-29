import { useState, useEffect, type FC, type ReactNode } from "react";
import {
  FaLink,
  FaArrowLeft,
  FaArrowRight,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaVuejs,
  FaBootstrap,
  FaGitAlt,
  FaGithub,
  FaNode,
  FaDatabase,
  FaAws,
  FaLock,
} from "react-icons/fa";
import {
  SiTailwindcss,
  SiDjango,
  SiLaravel,
  SiMongodb,
  SiFirebase,
  SiGraphql,
  SiVercel,
  SiNetlify,
} from "react-icons/si";

/* -------------------------------------------------------------------------- */
/*                                  TYPES                                     */
/* -------------------------------------------------------------------------- */

type SkillName =
  | "HTML5"
  | "CSS3"
  | "JavaScript (ES6+)"
  | "React.js"
  | "Vue.js"
  | "Tailwind CSS"
  | "Bootstrap"
  | "Framer Motion"
  | "Figma"
  | "Vite"
  | "Node.js"
  | "Express.js"
  | "Python"
  | "Django"
  | "PHP"
  | "Laravel"
  | "C#"
  | "ASP.NET Core"
  | "PostgreSQL"
  | "MySQL"
  | "MongoDB"
  | "Oracle"
  | "Supabase"
  | "Git"
  | "GitHub"
  | "GitHub Actions"
  | "Firebase"
  | "Vercel"
  | "Netlify"
  | "AOS"
  | "RESTful APIs"
  | "GraphQL"
  | "JWT"
  | "OAuth 2.0"
  | "CORS"
  | "CSRF"
  | "HTTPS"
  | "AWS (Basics)";

type SkillCategory =
  | "Frontend"
  | "Backend"
  | "Databases"
  | "Tools & Deployment"
  | "Other / Misc";

interface SkillsProps {
  corSkills?: boolean;
}

/* -------------------------------------------------------------------------- */
/*                                ICON MAP                                    */
/* -------------------------------------------------------------------------- */

const skillIconMap: Record<SkillName, ReactNode> = {
  HTML5: <FaHtml5 />,
  CSS3: <FaCss3Alt />,
  "JavaScript (ES6+)": <FaJs />,
  "React.js": <FaReact />,
  "Vue.js": <FaVuejs />,
  "Tailwind CSS": <SiTailwindcss />,
  Bootstrap: <FaBootstrap />,
  "Framer Motion": <FaLink />,
  Figma: <FaLink />,
  Vite: <FaLink />,
  "Node.js": <FaNode />,
  "Express.js": <FaLink />,
  Python: <FaLink />,
  Django: <SiDjango />,
  PHP: <FaLink />,
  Laravel: <SiLaravel />,
  "C#": <FaLink />,
  "ASP.NET Core": <FaLink />,
  PostgreSQL: <FaDatabase />,
  MySQL: <FaDatabase />,
  MongoDB: <SiMongodb />,
  Oracle: <FaDatabase />,
  Supabase: <FaLink />,
  Git: <FaGitAlt />,
  GitHub: <FaGithub />,
  "GitHub Actions": <FaLink />,
  Firebase: <SiFirebase />,
  Vercel: <SiVercel />,
  Netlify: <SiNetlify />,
  AOS: <FaLink />,
  "RESTful APIs": <FaLink />,
  GraphQL: <SiGraphql />,
  JWT: <FaLock />,
  "OAuth 2.0": <FaLock />,
  CORS: <FaLink />,
  CSRF: <FaLock />,
  HTTPS: <FaLink />,
  "AWS (Basics)": <FaAws />,
};

/* -------------------------------------------------------------------------- */
/*                              CATEGORY MAP                                  */
/* -------------------------------------------------------------------------- */

const skillCategories: Record<SkillCategory, SkillName[]> = {
  Frontend: [
    "HTML5",
    "CSS3",
    "JavaScript (ES6+)",
    "React.js",
    "Vue.js",
    "Tailwind CSS",
    "Bootstrap",
    "Framer Motion",
    "Figma",
    "Vite",
  ],
  Backend: [
    "Node.js",
    "Express.js",
    "Python",
    "Django",
    "PHP",
    "Laravel",
    "C#",
    "ASP.NET Core",
  ],
  Databases: ["PostgreSQL", "MySQL", "MongoDB", "Oracle", "Supabase"],
  "Tools & Deployment": [
    "Git",
    "GitHub",
    "GitHub Actions",
    "Firebase",
    "Vercel",
    "Netlify",
    "AOS",
  ],
  "Other / Misc": [
    "RESTful APIs",
    "GraphQL",
    "JWT",
    "OAuth 2.0",
    "CORS",
    "CSRF",
    "HTTPS",
    "AWS (Basics)",
  ],
};

/* -------------------------------------------------------------------------- */
/*                              COMPONENT                                     */
/* -------------------------------------------------------------------------- */

const Skills: FC<SkillsProps> = ({ corSkills }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);

  const filteredCategories = Object.entries(skillCategories)
    .map(([category, skills]) => {
      const filteredSkills = skills.filter((skill) =>
        skill.toLowerCase().includes(searchTerm.toLowerCase())
      );
      return { category, skills: filteredSkills };
    })
    .filter(({ skills }) => skills.length > 0);

  useEffect(() => {
    if (currentIndex >= filteredCategories.length) {
      setCurrentIndex(
        filteredCategories.length > 0 ? filteredCategories.length - 1 : 0
      );
    }
  }, [currentIndex, filteredCategories]);

  const handlePrev = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? filteredCategories.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setCurrentIndex((prev) =>
      prev === filteredCategories.length - 1 ? 0 : prev + 1
    );
  };

  if (filteredCategories.length === 0) {
    return (
      <section
        className="max-w-5xl mx-auto my-16 p-4 text-center"
        aria-label="Skills and Tools"
      >
        <h2 className="text-3xl font-extrabold text-primary mb-8 font-heading">
          {corSkills ? "Core Skills & Tools" : "Skills & Tools"}
        </h2>
        <input
          type="text"
          placeholder="Search skills..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full sm:w-1/2 border border-accent bg-base text-ink placeholder:text-accent px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-highlight mb-8"
          aria-label="Search skills"
        />
        <p className="text-accent text-lg">No matching skills found.</p>
      </section>
    );
  }

  const { category } = filteredCategories[currentIndex];

  return (
    <section
      className="max-w-7xl mx-auto my-16 px-4"
      data-aos="fade-up"
      aria-label="Skills and Tools"
    >
      <h2 className="text-3xl font-extrabold text-primary mb-6 text-center font-heading">
        {corSkills ? "Core Skills & Tools" : "Skills & Tools"}
      </h2>

      <div className={`flex justify-center mb-8 ${corSkills ? "hidden" : ""}`}>
        <input
          type="text"
          placeholder="Search skills..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full sm:w-1/2 border border-accent bg-base text-ink placeholder:text-accent px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-highlight"
          aria-label="Search skills"
        />
      </div>

      <div className="relative flex items-center justify-center w-full overflow-hidden">
        {/* Prev Button */}
        <button
          onClick={handlePrev}
          aria-label="Previous skill category"
          className="min-w-[44px] min-h-[44px] p-2 sm:p-3 rounded-full bg-highlight text-ink hover:bg-warm focus:outline-none focus:ring-2 focus:ring-accent shadow-md"
        >
          <FaArrowLeft size={18} />
        </button>

        {/* Skill Grid Slider */}
        <div className="flex overflow-hidden mx-3 sm:mx-6 w-full max-w-full">
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{
              transform: `translateX(-${currentIndex * 100}%)`,
              width: `${filteredCategories.length * 100}%`,
            }}
          >
            {filteredCategories.map(({ category, skills }, idx) => (
              <div
                key={category}
                className="w-full flex-shrink-0 px-2 grid grid-cols-2 xs:grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-6"
                aria-hidden={idx !== currentIndex}
                role="group"
                aria-label={`Skill category: ${category}`}
              >
                {skills.map((skill, i) => (
                  <div
                    key={skill}
                    className="bg-sand border border-accent p-2 rounded-xl shadow-md hover:shadow-3xl transform hover:scale-105 transition-all duration-300 ease-out flex flex-col items-center justify-center text-ink"
                    role="listitem"
                    data-aos="zoom-in"
                    data-aos-delay={i * 100}
                  >
                    <div className="text-3xl sm:text-4xl text-primary mb-2">
                      {skillIconMap[skill as SkillName] || <FaLink />}
                    </div>
                    <span className="text-base sm:text-lg font-semibold text-center">
                      {skill}
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Next Button */}
        <button
          onClick={handleNext}
          aria-label="Next skill category"
          className="min-w-[44px] min-h-[44px] p-2 sm:p-3 rounded-full bg-highlight text-ink hover:bg-warm focus:outline-none focus:ring-2 focus:ring-accent shadow-md"
        >
          <FaArrowRight size={18} />
        </button>
      </div>

      {/* Category Label */}
      <h3 className="text-lg font-bold text-center mt-6 text-accent">
        {category}
      </h3>

      {/* Pagination Dots */}
      <div
        className="flex justify-center mt-4 space-x-3"
        role="tablist"
        aria-label="Skill category pagination"
      >
        {filteredCategories.map(({ category }, idx) => (
          <button
            key={category}
            onClick={() => setCurrentIndex(idx)}
            aria-selected={idx === currentIndex}
            role="tab"
            aria-controls={`category-panel-${idx}`}
            id={`category-tab-${idx}`}
            className={`w-3 h-3 rounded-full transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-accent ${
              idx === currentIndex ? "bg-highlight" : "bg-accent"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default Skills;
