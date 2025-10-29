import ecommerceImg from "../assets/projects.png";
import eduDbImg from "../assets/projects.png";
import coastal from "../assets/coastal.png";
import blog from "../assets/resort blog.png";
// import  from "../assets/stipend-app.png";
// import screen1 from "../assets/screen1.png";
// import screen2 from "../assets/screen2.png";

const projects = [
  {
    title: "Coastal Beach Resort Website",
    description:
      `This responsive web application was built for a coastal beach resort. It features a real-time booking system, an interactive image gallery. Designed with a focus on user experience and modern aesthetics, the application ensures seamless performance across devices while providing an intuitive interface for both guests and administrators.

This project highlights my skills in building scalable, user-centric web applications with a clean and responsive design.`,
    link: "https://coastal-beach-resort.vercel.app/",
    github: "https://github.com/erisndev/Coastal-Beach-Resort",
    image: coastal,
    tags: ["MongoDB", "ExpressJS", "ReactJS", "NodeJS", "TailwindCSS", "Shadcn-UI"],
    category: "Web",
    isDemo: false,
    challenges:
      "Designing an intuitive, mobile-first UI that handles real-time booking logic.",
    solutions:
      "Integrated third-party calendar tools with a custom backend using NodeJS and MongoDB for booking management.",
    screenshots: [coastal, coastal],
    videoDemo: "",
    testimonial:
      "The interface is seamless and intuitive — Resort Manager",
  },
  {
    title: "Coastal Beach Resort Blog – Front-End Showcase",
    description:
      "This responsive blog application was developed for a coastal beach resort, focusing purely on front-end technologies. It utilizes JavaScript objects and arrays to manage blog content dynamically without a backend. Featuring a clean layout, responsive design, and an interactive image section, the blog provides an engaging user experience across devices.",
    link: "https://github.com/Viewor/coastal_beach_resort_blog",
    github: "https://github.com/Viewor/coastal_beach_resort_blog",
    image: blog,
    tags: ["ReactJS", "NodeJS", "TailwindCSS", "Shadcn-UI"],
    category: "Web",
    isDemo: false,
    challenges:
      "Creating dynamic blog functionality without a backend or CMS.",
    solutions:
      "Used React state and static JSON data to simulate blog management functionality.",
    screenshots: [blog, blog],
    videoDemo: "",
    testimonial:
      "Sleek and responsive — perfect for lightweight projects. — Viewer",
  },
  {
    title: "E-commerce Platform",
    description:
      "A scalable online store built with WordPress, PHP, and JavaScript. Features include product filtering, cart management, and secure checkout.",
    link: "#",
    github: "https://github.com/vuyo/ecommerce",
    image: ecommerceImg,
    tags: ["WordPress", "PHP", "JavaScript", "WooCommerce"],
    category: "Open Source",
    isDemo: false,
    challenges:
      "Ensuring performance and scalability with multiple product categories and users.",
    solutions:
      "Used WooCommerce with custom plugins and caching strategies to optimize load times and checkout flow.",
    screenshots: [ecommerceImg, ecommerceImg],
    videoDemo: "",
    testimonial:
      "The platform streamlined our entire e-commerce process. — Store Owner",
  },
  {
    title: "Educational Database System",
    description:
      "A centralized database for secondary schools, built with Laravel and MySQL. Includes student records, attendance tracking, and admin dashboards.",
    link: "#",
    github: "https://github.com/vuyo/edu-db",
    image: eduDbImg,
    tags: ["Laravel", "MySQL", "Admin Panel", "Responsive UI"],
    category: "Mobile",
    isDemo: false,
    challenges:
      "Managing large datasets while keeping the UI responsive on mobile devices.",
    solutions:
      "Built optimized MySQL queries and used Laravel's API resources to handle data efficiently.",
    screenshots: [eduDbImg, eduDbImg],
    videoDemo: "",
    testimonial:
      "This tool changed how we manage student records — School Administrator",
  },
  {
    title: "Stipend Management Platform",
    description:
      "Platform to manage intern stipends securely. A web-based application used by NGOs to register interns, track attendance, and process stipends.",
    link: "https://stipend-platform.com",
    github: "https://github.com/viewor/projects",
    image: eduDbImg,
    tags: ["ReactJS", "Node.js", "PostgreSQL", "TailwindCSS"],
    category: "Web",
    isDemo: true,
    challenges:
      "Managing attendance verification across different regions securely and efficiently.",
    solutions:
      "Implemented real-time attendance sync with supervisor validation using Node and WebSockets.",
    screenshots: [blog, coastal, eduDbImg],
    videoDemo: "",
    testimonial:
      "This platform helped us streamline intern payments across all regions — Project Lead",
  },
];

export default projects;
