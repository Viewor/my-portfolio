import { useState } from "react";
import ProjectCard from "../Components/ProjectCard";
import WorkCard from "../Components/WorkCard";
import ProjectModal from "../Components/ProjectModal";
import projectsData from "../data/Projects";

interface Project {
  title: string;
  description: string;
  link: string;
  github?: string;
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

const categories = ["All", "Web", "Mobile", "Design", "Open Source"];
const PROJECTS_PER_PAGE = 6;

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  const projects: Project[] = projectsData;

  // --- Filtering ---
  const filteredProjects = projects.filter((project) => {
    const matchesCategory =
      selectedCategory === "All" || project.category === selectedCategory;
    const matchesSearch = project.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // --- Pagination ---
  const totalPages = Math.ceil(filteredProjects.length / PROJECTS_PER_PAGE);
  const startIdx = (currentPage - 1) * PROJECTS_PER_PAGE;
  const currentProjects = filteredProjects.slice(
    startIdx,
    startIdx + PROJECTS_PER_PAGE
  );

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <>
      <main className="py-16 px-4 bg-bases min-h-screen">
        <div className="max-w-7xl mx-auto">
          {/* ---- Heading ---- */}
          <div className="text-center mb-12" data-aos="fade-down">
            <h1 className="text-4xl sm:text-5xl font-bold text-primary mb-4">
              Featured{" "}
              <span className="bg-gradient-to-r from-gradient-from via-via-color to-gradient-to bg-clip-text text-transparent">
                Projects
              </span>
            </h1>
            <p className="text-lg text-accent max-w-2xl mx-auto">
              Explore a curated selection of my work showcasing full-stack
              development expertise.
            </p>
          </div>

          {/* ---- Filters ---- */}
          <section className="mb-10" data-aos="fade-up">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
              {/* Category buttons */}
              <div className="flex flex-wrap gap-3 justify-center sm:justify-start">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => {
                      setSelectedCategory(cat);
                      setCurrentPage(1);
                    }}
                    className={`px-6 py-2.5 rounded-full font-semibold text-sm transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-highlight
                      ${
                        selectedCategory === cat
                          ? "bg-gradient-to-r from-gradient-from via-via-color to-gradient-to text-white shadow-lg scale-105"
                          : "bg-sand text-ink hover:bg-highlight hover:text-white border border-border"
                      }`}
                    aria-pressed={selectedCategory === cat}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Search */}
              <input
                type="search"
                aria-label="Search projects"
                placeholder="Search projects..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1);
                }}
                className="border-2 border-border rounded-lg px-4 py-2.5 text-sm w-full max-w-xs focus:outline-none focus:border-highlight transition-colors bg-white dark:bg-sand"
              />
            </div>
          </section>

          {/* ---- Projects Grid ---- */}
          <section className="mb-12">
            {currentProjects.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {currentProjects.map((project) => (
                  <div
                    key={project.title}
                    onClick={() => setSelectedProject(project)}
                    className="cursor-pointer hover:scale-[1.02] transition-transform duration-200"
                  >
                    <ProjectCard {...project} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <p className="text-xl text-accent mb-4">
                  No projects match your criteria
                </p>
                <p className="text-sm text-ink">
                  Try adjusting your filters or search term.
                </p>
              </div>
            )}
          </section>

          {/* ---- Pagination ---- */}
          {filteredProjects.length > PROJECTS_PER_PAGE && (
            <div className="flex justify-center mt-12 gap-3">
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="px-5 py-2.5 rounded-lg bg-sand text-ink hover:bg-highlight hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-all border border-border font-medium"
              >
                Previous
              </button>

              {Array.from({ length: totalPages }, (_, idx) => (
                <button
                  key={idx}
                  onClick={() => handlePageChange(idx + 1)}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                    currentPage === idx + 1
                      ? "bg-gradient-to-r from-gradient-from via-via-color to-gradient-to text-white shadow-lg"
                      : "bg-sand text-ink hover:bg-highlight hover:text-white border border-border"
                  }`}
                  aria-current={currentPage === idx + 1 ? "page" : undefined}
                >
                  {idx + 1}
                </button>
              ))}

              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="px-5 py-2.5 rounded-lg bg-sand text-ink hover:bg-highlight hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-all border border-border font-medium"
              >
                Next
              </button>
            </div>
          )}

          {/* ---- Additional Work Section ---- */}
          <WorkCard />
        </div>
      </main>

      {/* ---- Modal ---- */}
        {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </>
  );
};

export default Projects;
