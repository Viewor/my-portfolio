import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

// Define the types for the ProjectCard props
interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
  link: string;
  github: string;
  tags?: string[];
  isDemo?: boolean;
}

const ProjectCard: React.FC<ProjectCardProps> = ({
  title,
  description,
  image,
  link,
  github,
  tags = [],
  isDemo = false,
}) => {
  return (
    <motion.article
      className="group relative rounded-2xl overflow-hidden bg-white dark:bg-sand shadow-lg hover:shadow-2xl transition-all duration-500 border border-border h-full flex flex-col"
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      data-aos="fade-up"
      tabIndex={0}
      aria-label={`Project: ${title}`}
    >
      <div className="relative overflow-hidden h-56">
        <motion.img
          src={image}
          alt={`${title} preview`}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.6 }}
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

        {isDemo && (
          <span className="absolute top-3 right-3 bg-success text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
            LIVE DEMO
          </span>
        )}
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-2xl font-bold text-primary mb-3 group-hover:text-highlight transition-colors">
          {title}
        </h3>

        <p className="text-ink text-sm leading-relaxed line-clamp-3 mb-4 flex-grow">
          {description}
        </p>

        <div className="flex flex-wrap gap-2 mb-6">
          {tags.slice(0, 4).map((tag, index) => (
            <span
              key={index}
              className="text-xs bg-sand dark:bg-primary/10 text-accent px-3 py-1 rounded-full font-medium border border-border"
            >
              {tag}
            </span>
          ))}
          {tags.length > 4 && (
            <span className="text-xs text-accent font-semibold px-2">
              +{tags.length - 4}
            </span>
          )}
        </div>

        {(link || github) && (
          <div className="flex gap-3 mt-auto pt-4 border-t border-border">
            {link && (
              <a
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-highlight hover:text-warm font-semibold transition-colors group"
                aria-label={`View ${title} project`}
              >
                <FaExternalLinkAlt className="group-hover:translate-x-1 transition-transform" />
                Live Demo
              </a>
            )}
            {github && (
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-accent hover:text-primary font-semibold transition-colors"
                aria-label={`View ${title} on GitHub`}
              >
                <FaGithub />
                Source
              </a>
            )}
          </div>
        )}
      </div>
    </motion.article>
  );
};

export default ProjectCard;
