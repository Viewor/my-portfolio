import InfoCard from "../Components/InfoCard";
import me from "../assets/vuyo.jpg";
import services from "../assets/services.jpg";
import projects from "../assets/projects.png";
import Testimonials from "./Testimonials";
import Hero from "../Components/Hero";
import Skills from "../Components/Skills";
import SkillsList from "../Components/SkillsList";
import { NavLink } from "react-router-dom";

const Home = () => {

  const cards = [
    {
      title: "About Me",
      image: me,
      alt: "Portrait of Vuyo",
      description:
        "Hi there! I'm Vuyo, a dedicated Software & Backend Developer specializing in modular, scalable system architecture. I blend technical depth with efficient problem-solving to build secure server environments, optimize complex data pipelines, and power seamless digital experiences.",
      button: "Read More",
      to: "/about",
    },
    {
      title: "Services",
      image: services,
      alt: "Laptop and code",
      description: `I build fast, reliable, and scalable REST APIs and microservices using Node.js, Python/Django, C#/.NET, and PHP/Laravel.
      I create strong backend systems to handle your data safely and efficiently.
       I make sure your apps are secure with the latest protection methods. 
       I also help with automatic testing and hosting to keep your projects running smoothly.`,
      button: "Explore",
      to: "/services",
    },
    {
      title: "What I’ve Built",
      image: projects,
      alt: "Project gallery",
      description:
        "Explore a curated selection of my favorite projects — from backend systems and dashboards to interactive frontends and data visualizations.",
      button: "View Projects",
      to: "/projects",
    },
  ];

  const impactReach = [
    { label: "Projects Deployed", value: "12+" },
    { label: "Countries Reached", value: "5" },
    { label: "Lines of Code", value: "100K+" },
    { label: "Design Systems Built", value: "3" },
  ];

  return (
    <main className="bg-bases text-ink min-h-screen px-6 md:px-8 pt-8 animate-fade-in">
      {/* Hero Section */}
      <Hero />

      {/* Info Cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 mb-20" data-aos="fade-up">
        {cards.map((card, index) => (
          <InfoCard key={index} {...card} />
        ))}
      </section>

      {/* Testimonials */}
      <section className="animation-fadeInUp" data-aos="fade-up">
        <Testimonials />
      </section>

      {/* Impact & Skills Section */}
      <section className="bg-sand text-ink rounded-md py-12 md:py-20 mt-16 animation-fadeInUp" data-aos="fade-up">
        {/* Impact Metrics */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-primary mb-4">Impact & Reach</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-lg">
            {impactReach.map(({ label, value }) => (
              <div key={label}>
                <span className="text-highlight font-semibold text-2xl">{value}</span><br />
                <span className="text-accent text-sm md:text-base">{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Skills Grid */}
        <Skills corSkills={false} />

        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 my-20" aria-label="Call to Action and Design Philosophy" data-aos="fade-up">
          {/* Call to Action */}
          <div className="text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-primary mb-4">
              Let’s Build Something Together
            </h2>
            <p className="text-ink text-base sm:text-lg mb-8 max-w-2xl mx-auto">
              Whether it's a brand story, a scalable system, or a motion-rich interface — I'm ready to collaborate.
            </p>
            <NavLink
              to="/contact"
              className="inline-block bg-highlight text-ink px-6 py-3 text-base font-semibold rounded-full hover:bg-warm transition duration-300 focus:outline-none focus:ring-2 focus:ring-highlight"
            >
              Get in Touch
            </NavLink>
          </div>
        </section>

      </section>

      {/* Tools & Technologies */}
      <section className="mt-20 animation-fadeInUp" data-aos="fade-up">
        <SkillsList />
      </section>

      {/* Banner 
      <div className={`py-4 ${localStorage.getItem("theme") === "light" ? "bg-primary" : ""}`} data-aos="fade-up">
        <img src={banner} alt="Closing banner" className="w-full" />
      </div>*/}
    </main>
  );
};

export default Home;
