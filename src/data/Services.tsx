import { FaLaptopCode, FaServer, FaDatabase, FaShieldAlt, FaTools, FaCloudUploadAlt } from 'react-icons/fa';

const services = [
  {
    title: 'Frontend Development',
    icon: <FaLaptopCode className="text-highlight text-3xl mb-3" />,
    description:
      'Build responsive, interactive, and accessible interfaces using React.js, Vue.js, Tailwind CSS, and Bootstrap. Focus on performance and pixel-perfect UI design.',
  },
  {
    title: 'Backend Development',
    icon: <FaServer className="text-highlight text-3xl mb-3" />,
    description:
      'Develop robust, scalable backend systems using Node.js, Django, Laravel, and ASP.NET Core. Implement REST and GraphQL APIs tailored to your business needs.',
  },
  {
    title: 'Database Management',
    icon: <FaDatabase className="text-highlight text-3xl mb-3" />,
    description:
      'Design and manage both SQL (PostgreSQL, MySQL) and NoSQL (MongoDB) database to ensure efficient data storage, retrieval, and scalability.',
  },
  {
    title: 'Security & Authentication',
    icon: <FaShieldAlt className="text-highlight text-3xl mb-3" />,
    description:
      'Implement secure authentication and authorization using JWT, OAuth 2.0, HTTPS, and protect applications against CORS and CSRF vulnerabilities.',
  },
  {
    title: 'DevOps & Automation',
    icon: <FaTools className="text-highlight text-3xl mb-3" />,
    description:
      'Manage code with Git and GitHub. Automate testing, build, and deployment workflows using GitHub Actions for a seamless development lifecycle.',
  },
  {
    title: 'Deployment & Hosting',
    icon: <FaCloudUploadAlt className="text-highlight text-3xl mb-3" />,
    description:
      'Deploy full-stack applications to cloud platforms like Vercel and Netlify with CI/CD pipelines, global CDN, and serverless functions for optimal performance.',
  },
];

export default services;