import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

const SocialLinks = () => (
  <section className="my-12 text-center fade-in-up">
    <p className="text-primary text-base mb-4">You can also find me on:</p>
    <div className="flex justify-center gap-8 text-highlight text-3xl">
      <a
        href="https://github.com/yourusername"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub Profile"
        className="hover:text-warm transition-colors"
      >
        <FaGithub />
      </a>
      <a
        href="https://linkedin.com/in/vuyolwethu-dlamini"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn Profile"
        className="hover:text-warm transition-colors"
      >
        <FaLinkedin />
      </a>
      <a
        href="https://twitter.com/yourusername"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Twitter Profile"
        className="hover:text-warm transition-colors"
      >
        <FaTwitter />
      </a>
    </div>
  </section>
);

export default SocialLinks;
