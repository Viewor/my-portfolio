import { NavLink } from "react-router-dom";
import me from "../assets/vuyo_profile.png";
// import Skills from "../Components/Skills";
import { FaHeart, FaCode, FaMusic, FaBookOpen, FaBicycle } from "react-icons/fa";
import type { IconType } from "react-icons";
import Experience from "../Components/AboutMe/Experience";
import Education from "../Components/AboutMe/Education";
import Hobbies from "../Components/AboutMe/Hobbies";

// Define types for each section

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

interface AboutProps {
  // You can define any props if required, otherwise leave this as empty
}

const About: React.FC<AboutProps> = () => {
 
const experiences: ExperienceItem[] = [
  {
    id: 1,
    role: "Software Developer",
    company: "Erisn Africa Group",
    date: "Sep 2024 – Present",
    description:
      "Developing scalable web applications to solve real-world business challenges. Built a multi-tenant accounting system for financial management with features like profit & loss, balance sheets, general ledger, and invoice tracking. Collaborated on a booking platform integrated with Instabridge for coastal resort reservations, and currently working on a secure file-sharing system to assist with tender applications for both bidder and tender issuer.",
  },
  {
    id: 2,
    role: "Frontend Developer",
    company: "Creative Agency",
    date: "Jun 2020 – Dec 2021",
    description:
      "Built responsive and visually engaging websites using Vue.js and Tailwind CSS. Integrated RESTful APIs to enhance interactivity and performance. Worked closely with UI/UX designers to maintain brand identity and deliver seamless user experiences.",
  },
];

  const educationList: EducationItem[] = [
    {
      id: "1",
      degree: "Bachelor of Science in Computer Science",
      institution: "University of Technology",
      period: "2016 – 2020",
      details:
        "Specialized in software engineering and web development. Graduated with honors.",
    },
  ];

  const hobbiesList: Hobby[] = [
    { icon: FaCode, label: "Open Source Coding" },
    { icon: FaBookOpen, label: "Reading Tech & Philosophy" },
    { icon: FaMusic, label: "Music Production" },
    { icon: FaHeart, label: "Volunteering" },
    { icon: FaBicycle, label: "Cycling Outdoors" },
  ];

  const hobbiesText =
    "When I’m not coding, I enjoy hiking, photography, and exploring new tech trends. I’m passionate about open-source contributions and love attending developer meetups.";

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
          Full Stack Web Developer | Passionate About Scalable, Secure, and User‑Centered Systems
        </p>
      </section>

      {/* Bio + Image */}
      <section className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div
          className="rounded-full overflow-hidden shadow-lg bg-sand"
          data-aos="fade-right"
        >
          <img
            src={me}
            alt="Portrait of Vuyolwethu Dlamini"
            className="w-full h-auto object-cover"
          />
        </div>

        <div className="text-justify text-ink" data-aos="fade-left">
          <h2 className="text-2xl font-bold text-primary mb-4">
            Hi, I'm Vuyolwethu
          </h2>
          <p className="leading-relaxed mb-4">
            I build modular, scalable web applications backed by a strong
            foundation in UI/UX design and brand integrity. From accounting
            systems and stipend platforms to hospitality dashboards, I ensure
            every project is aligned with both vision and function.
          </p>
          <p className="mb-4">
            My toolset spans React.js, Vue.js, Tailwind CSS, Bootstrap, and
            Figma — paired with a product mindset. I believe in crafting
            interfaces that are intuitive, performant, and emotionally
            resonant.
          </p>
          <p className="text-warm italic text-xs md:text-sm">
            “Code is my canvas. Design is my voice.”
          </p>
        </div>
      </section>

      {/* Skills Section 
      <section className="max-w-5xl mx-auto mt-16" data-aos="fade-up">
        <Skills corSkills={true} />
      </section>*/}

      {/* Experience */}
      <Experience experiences={experiences} />

      {/* Education */}
      <Education educationList={educationList} />

      {/* Hobbies */}
      <Hobbies hobbiesText={hobbiesText} hobbiesList={hobbiesList} />

      {/* CTA */}
      <section
        className="max-w-5xl mx-auto mt-16 text-center bg-sand p-8 rounded-lg shadow-md"
        data-aos="zoom-in"
      >
        <h2 className="text-2xl font-bold text-primary mb-4">
          Let’s Build Something Meaningful
        </h2>
        <p className="text-ink mb-6">
          Whether you're a startup, a creative brand, or a fellow developer — I’d love to collaborate.
        </p>
        <div className="flex justify-center gap-4 flex-wrap">
          <NavLink
            to="/contact"
            className="bg-highlight text-base px-5 py-2 rounded-md hover:bg-warm transition"
          >
            Contact Me
          </NavLink>
          <NavLink
            to="/projects"
            className="border border-accent text-accent px-5 py-2 rounded-md hover:bg-accent hover:text-base transition"
          >
            View Projects
          </NavLink>
        </div>
      </section>
    </main>
  );
};

export default About;
