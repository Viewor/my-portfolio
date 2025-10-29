import ecommerceImg from "../assets/projects.png";
import eduDbImg from "../assets/projects.png";
import coastal from "../assets/coastal.png";
import blog from "../assets/resort blog.png";

const projects = [
  {
    title: "Coastal Beach Resort Website",
    description:
      "This responsive web application was built for a coastal beach resort. It features a real-time booking system, an interactive image gallery. Designed with a focus on user experience and modern aesthetics, the application ensures seamless performance across devices while providing an intuitive interface for both guests and administrators. This project highlights my skills in building scalable, user-centric web applications with a clean and responsive design.",
    link: "https://coastal-beach-resort.vercel.app/",
    github: "https://github.com/erisndev/Coastal-Beach-Resort",
    image: coastal,
    isDemo: false,
    tags: ["MongoDB", "ExpressJS", "ReactJS", "NodeJS", "TailwindCSS", "Shadcn-UI"],
  },
  {
    title: "Coastal Beach Resort Blog – Front-End Showcase",
    description:
      "This responsive blog application was developed for a coastal beach resort, focusing purely on front-end technologies. It utilizes JavaScript objects and arrays to manage blog content dynamically without a backend. Featuring a clean layout, responsive design, and an interactive image section, the blog provides an engaging user experience across devices. This project demonstrates my ability to build functional and visually appealing applications using client-side data structures and modern UI design principles.",
    link: "https://github.com/Viewor/coastal_beach_resort_blog",
    github: "https://github.com/Viewor/coastal_beach_resort_blog",
    image: blog,
    tags: ["ReactJS", "NodeJS", "TailwindCSS", "Shadcn-UI"],
  },
  {
    title: "E-commerce Platform",
    description:
      "A scalable online store built with WordPress, PHP, and JavaScript. Features include product filtering, cart management, and secure checkout.",
    link: "#",
    github: "https://github.com/vuyo/ecommerce",
    image: ecommerceImg,
    tags: ["WordPress", "PHP", "JavaScript", "WooCommerce"],
  },
  {
    title: "Educational Database System",
    description:
      "A centralized database for secondary schools, built with Laravel and MySQL. Includes student records, attendance tracking, and admin dashboards.",
    link: "#",
    github: "https://github.com/vuyo/edu-db",
    image: eduDbImg,
    tags: ["Laravel", "MySQL", "Admin Panel", "Responsive UI"],
  },
];


export default projects;
