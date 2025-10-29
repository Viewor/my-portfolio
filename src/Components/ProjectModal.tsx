import { useEffect } from "react";
import type { FC } from "react";
import { createPortal } from "react-dom"; // Add this import

interface Project {
  title: string;
  description: string;
  link: string;
  github: string;
  image: string;
  tags: string[];
  category: string;
  isDemo: boolean;
  challenges: string;
  solutions: string;
  screenshots: string[];
  videoDemo: string;
  testimonial: string;
}

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

const ProjectModal: FC<ProjectModalProps> = ({ project, onClose }) => {
  // Prevent scrolling when modal is open
  useEffect(() => {
    if (project) document.body.classList.add("overflow-hidden");
    return () => document.body.classList.remove("overflow-hidden");
  }, [project]);

  // Close on "Escape" key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  if (!project) return null;

  // Portal the entire modal to document.body for proper fixed positioning
  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm px-4 py-8 animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-title"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="relative w-full max-w-3xl bg-bases rounded-xl shadow-2xl overflow-y-auto scrollbar-hide max-h-[85vh] p-6 animate-scale-in">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-accent hover:text-highlight text-xl transition-colors"
          aria-label="Close modal"
        >
          ✕
        </button>

        {/* Header */}
        <h2
          id="project-title"
          className="text-2xl sm:text-3xl font-bold text-primary text-center mb-4"
        >
          {project.title}
        </h2>

        {/* Description */}
        <p className="text-ink text-sm sm:text-base leading-relaxed mb-6">
          {project.description}
        </p>

        {/* Video or Screenshots */}
        {project.videoDemo ? (
          <div className="aspect-video rounded-md overflow-hidden mb-6">
            <iframe
              src={project.videoDemo}
              title={`${project.title} Video Demo`}
              className="w-full h-full"
              allowFullScreen
            />
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            {project.screenshots?.map((src, idx) => (
              <img
                key={idx}
                src={src}
                alt={`${project.title} Screenshot ${idx + 1}`}
                className="rounded-md object-cover"
                loading="lazy"
              />
            ))}
          </div>
        )}

        {/* Challenges & Solutions */}
        <div className="space-y-4">
          {project.challenges && (
            <section>
              <h3 className="text-lg font-semibold text-primary mb-1">
                Challenges
              </h3>
              <p className="text-ink text-sm leading-relaxed">
                {project.challenges}
              </p>
            </section>
          )}

          {project.solutions && (
            <section>
              <h3 className="text-lg font-semibold text-primary mb-1">
                Solutions
              </h3>
              <p className="text-ink text-sm leading-relaxed">
                {project.solutions}
              </p>
            </section>
          )}
        </div>

        {/* Tags */}
        {project.tags?.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-6">
            {project.tags.map((tech, index) => (
              <span
                key={index}
                className="bg-highlight text-xs px-3 py-1 rounded-full text-ink"
              >
                {tech}
              </span>
            ))}
          </div>
        )}

        {/* Links */}
        <div className="flex flex-wrap items-center gap-4 mt-6">
          {project.isDemo && (
            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              className="text-accent hover:underline font-medium"
            >
              Live Demo ↗
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="text-accent hover:underline font-medium"
            >
              GitHub ↗
            </a>
          )}
        </div>

        {/* Testimonial */}
        {project.testimonial && (
          <blockquote className="italic text-accent border-l-4 border-highlight pl-4 mt-6 text-sm leading-relaxed">
            "{project.testimonial}"
          </blockquote>
        )}
      </div>
    </div>,
    document.body // Mount directly to body
  );
};

export default ProjectModal;