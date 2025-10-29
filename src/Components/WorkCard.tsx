import { FiMail, FiCalendar, FiGlobe } from "react-icons/fi";
import { NavLink } from "react-router-dom";

const contactDetails = [
  {
    icon: <FiMail className="text-3xl text-highlight" aria-hidden="true" />,
    title: "Contact",
    content: (
      <address>
        <a
          href="mailto:vuyodlamean@gmail.com"
          className="text-accent hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
          rel="noopener noreferrer"
        >
          vuyodlamean@gmail.com
        </a>
      </address>
    ),
    animation: "animate-fade-left",
  },
  {
    icon: <FiCalendar className="text-3xl text-highlight" aria-hidden="true" />,
    title: "Availability",
    content: "Hourly, project-based, or long-term contracts",
    animation: "animate-scale-in",
  },
  {
    icon: <FiGlobe className="text-3xl text-highlight" aria-hidden="true" />,
    title: "Work Style",
    content: "Remote-first, flexible hours",
    animation: "animate-fade-right",
  },
];

const techStack = [
  "ReactJS",
  "VueJS",
  "TailwindCSS",
  "Figma",
  "Framer Motion",
  "MySQL",
];

const WorkTogetherFullWidth = () => {
  return (
    <section
      className="w-full bg-gradient-to-br from-bases to-primary/45 text-ink py-20 px-6 sm:px-12 lg:px-24 animate-fadeInUp"
      aria-labelledby="work-together-heading"
    >
      <div className="max-w-7xl mx-auto text-center space-y-12">
        {/* Heading */}
        <h2
          id="work-together-heading"
          className="text-4xl sm:text-5xl font-extrabold text-primary animate-pulse"
        >
          Let’s Work Together
        </h2>

        {/* Subheading */}
        <p className="text-lg sm:text-xl text-accent max-w-2xl mx-auto px-2">
          Have a project in mind? Need a reliable developer to bring your idea to
          life? I’m here to help — with precision, creativity, and a passion for
          clean code.
        </p>

        {/* Contact Info Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 text-left sm:text-center">
          {contactDetails.map(({ icon, title, content, animation }) => (
            <div
              key={title}
              className={`flex items-center sm:flex-col sm:items-center gap-4 ${animation}`}
              role="group"
              tabIndex={0}
              aria-label={title}
            >
              <div className="flex-shrink-0">{icon}</div>
              <div className="text-accent max-w-xs">
                <span className="font-semibold text-primary block mb-1">{title}:</span>
                {content}
              </div>
            </div>
          ))}
        </div>

        {/* Tech Stack Badges */}
        <div className="flex flex-wrap justify-center gap-4 mt-6 px-2">
          {techStack.map((tech) => (
            <span
              key={tech}
              className="bg-highlight text-ink text-sm font-medium px-4 py-1 rounded-full shadow-sm hover:bg-warm transition duration-300 animate-scale-in"
              tabIndex={0}
            >
              {tech}
            </span>
          ))}
        </div>

        {/* CTA Button */}
        <div className="mt-8">
          <NavLink
            to="/contact"
            className="inline-block bg-highlight text-ink text-base px-8 py-3 rounded-full shadow-md hover:bg-warm transition duration-300 animate-scale-in focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            tabIndex={0}
          >
            Get in Touch
          </NavLink>
        </div>

        {/* Availability Note */}
        <p className="text-sm text-ink/60 mt-6 animate-fade-in">
          Currently accepting new projects for September 2025.
        </p>
      </div>
    </section>
  );
};

export default WorkTogetherFullWidth;
