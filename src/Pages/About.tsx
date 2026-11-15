import { NavLink } from "react-router-dom";
import me from "../assets/vuyo_profile.png";
// import Skills from "../Components/Skills";
import { FaHeart, FaCode, FaMusic, FaBookOpen, FaBicycle } from "react-icons/fa";
import type { IconType } from "react-icons";
import Experience from "../Components/AboutMe/Experience";
import Education from "../Components/AboutMe/Education";
import Hobbies from "../Components/AboutMe/Hobbies";

interface ExperienceItem {
  id: number;
  role: string;
  company: string;
  date: string;
  description: string;
}

interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  details: string;
}

interface Hobby {
  icon: IconType;
  label: string;
}

interface AboutProps {}

const About: React.FC<AboutProps> = () => {
  // Enhanced to highlight backend complexity, data flows, and technical solutions
  const experiences: ExperienceItem[] = [
    {
      id: 1,
      role: "Software Developer",
      company: "Erisn Africa Group",
      date: "Sep 2024 – Present",
      description:
        "Architecting scalable web applications and relational databases to address complex business requirements. Engineered a multi-tenant B2B accounting engine using Laravel and VueJS, securing data mutations through database transactions to guarantee 100% computational integrity across profit & loss statements and automated invoice ledgers. Collaborated on connecting bespoke React frontends with high-traffic hospitality channel managers (integrated with Booking.com API infrastructure) to eliminate double-booking exceptions. Currently designing an asynchronous backend file-routing pipeline to securely handle high-volume digital document submissions for corporate tender applications.",
    },
    {
      id: 2,
      role: "Freelance & Full-Stack Developer",
      company: "Independent Engineering Solutions",
      date: "Jun 2020 – Present",
      description:
        "Building end-to-end web architectures optimized for performance and automated data collection. Engineered SARentHub, a regional property marketplace featuring real-time location discovery powered by embedding the Haversine Formula into SQL queries. Optimized overall execution latency by offloading expensive geocoding tasks to an isolated background Python script orchestrated via server cron jobs, achieving a sub-40ms endpoint response. Developed scalable backends using Node.js (ExpressJS) and PostgreSQL for cultural educational platforms, customized tailored request-for-quote B2B modules inside WordPress/MySQL web systems, and built an automated workforce tracking application utilizing React/TypeScript to replace legacy spreadsheet management operations.",
    },
  ];

  const educationList: EducationItem[] = [
    {
      id: "1",
      degree: "Bachelor of Science in Computer Science",
      institution: "University of Technology",
      period: "2016 – 2020",
      details:
        "Focused on data structures, algorithmic complexity, relational database management systems, and system design pipelines.",
    },
  ];

  const hobbiesList: Hobby[] = [
    { icon: FaCode, label: "Open Source Code Contributions" },
    { icon: FaBookOpen, label: "Reading Tech Architecture & Philosophy" },
    { icon: FaMusic, label: "Digital Audio Processing & Production" },
    { icon: FaHeart, label: "Community Tech Volunteering" },
    { icon: FaBicycle, label: "Cycling Outdoors" },
  ];

  const hobbiesText =
    "When I'm away from the terminal, I enjoy exploring architectural software patterns, open-source script optimization, and diving into tech documentation. I am deeply passionate about engineering reliable software ecosystems and actively participating in local tech meetups.";

  return (
    <main className="bg-bases min-h-screen text-ink px-6 py-12 animate-fade-in">
      {/* Intro Header */}
      <section
        className="max-w-5xl mx-auto text-center mb-12"
        data-aos="fade-down"
      >
        <h1 className="text-4xl sm:text-5xl font-extrabold text-primary mb-3">
          <span className="border-b-4 border-highlight">About Me</span>
        </h1>
        <p className="text-accent text-md sm:text-xl pt-2">
          Backend & Software Developer | Focused on High-Performance APIs, Data Integrity, and System Automation
        </p>
      </section>

      {/* Bio + Image */}
      <section className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div
          className="rounded-2xl overflow-hidden shadow-lg bg-sand border border-border"
          data-aos="fade-right"
        >
          <img
            src={me}
            alt="Portrait of Vuyolwethu Dlamini"
            className="w-full h-auto object-cover"
          />
        </div>

        <div className="text-justify text-ink space-y-4" data-aos="fade-left">
          <h2 className="text-2xl font-bold text-primary">
            Hi, I'm Vuyolwethu
          </h2>
          <p className="leading-relaxed text-accent">
            I engineer resilient, secure, and clean web applications backed by a reliable system architecture mindset. From building financial dashboard ledgers to automating geospatial tracking scripts, I ensure data mutations are fast, accurate, and completely sound.
          </p>
          <p className="leading-relaxed">
            My development ecosystem centers around **Node.js (Express), PHP (Laravel), Python, and TypeScript**—coupled with robust schema designs using **PostgreSQL and MySQL**. I enjoy writing modular, well-tested code that optimizes server operations and minimizes client API overhead.
          </p>
          <p className="text-highlight italic text-xs md:text-sm font-semibold">
            “Clean architecture is code written for humans; high performance is engineering written for systems.”
          </p>
        </div>
      </section>

      {/* Experience */}
      <Experience experiences={experiences} />

      {/* Education */}
      <Education educationList={educationList} />

      {/* Hobbies */}
      <Hobbies hobbiesText={hobbiesText} hobbiesList={hobbiesList} />

      {/* CTA */}
      <section
        className="max-w-5xl mx-auto mt-16 text-center bg-sand p-8 rounded-2xl border border-border shadow-sm"
        data-aos="zoom-in"
      >
        <h2 className="text-2xl font-bold text-primary mb-4">
          Let’s Build Something Scalable
        </h2>
        <p className="text-accent mb-6 max-w-xl mx-auto">
          Whether you want to add an engineering resource to your corporate development team, optimize a slow database workflow, or scope a custom freelance system—let's build it right.
        </p>
        <div className="flex justify-center gap-4 flex-wrap">
          <NavLink
            to="/contact"
            className="bg-highlight text-bases font-medium px-5 py-2.5 rounded-md hover:bg-primary transition duration-300 shadow-sm"
          >
            Contact Me
          </NavLink>
          <NavLink
            to="/projects"
            className="border border-border bg-bases text-ink font-medium px-5 py-2.5 rounded-md hover:bg-sand transition duration-300 shadow-sm"
          >
            View Infrastructure Projects
          </NavLink>
        </div>
      </section>
    </main>
  );
};

export default About;
