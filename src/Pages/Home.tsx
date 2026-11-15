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
      "Hi there! I'm Vuyo, a Backend & Software Developer specializing in modular, scalable system architecture and database design. I engineer high-performance relational databases, optimize complex data schemas, and construct background automation engines to deliver secure, data-sound web infrastructures for corporate teams and freelance clients.",
    button: "Read More",
    to: "/about",
  },
  {
    title: "Services",
    image: services,
    alt: "Backend server terminal and modular code blocks",
    description:
      "I engineer fast, resilient REST APIs and application backends utilizing Node.js (Express), PHP (Laravel), and Python. My services center heavily on secure database modeling (PostgreSQL/MySQL), asynchronous background script automation via cron scheduling, third-party API configurations, and custom system integrations designed for business scalability.",
    button: "Explore",
    to: "/services",
  },
  {
    title: "What I’ve Built",
    image: projects,
    alt: "Technical software architecture diagram gallery",
    description:
      "Explore a curated engineering portfolio of production systems — from multi-tenant B2B accounting ledgers and geospatial property search modules built with the Haversine Formula, to automated internship workflow tracking systems and aggregate channel booking managers.",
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
