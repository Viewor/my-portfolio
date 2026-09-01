import type { ReactNode } from "react";
import { NavLink } from "react-router-dom";
import "aos/dist/aos.css";

interface InfoCardProps {
  title: string;
  image: string;
  alt?: string;
  description: string;
  button: ReactNode;
  to: string;
}

const InfoCard = ({
  title,
  image,
  alt = "Card image",
  description,
  button,
  to,
}: InfoCardProps) => {
  const cardId = `card-${title.replace(/\s+/g, "-").toLowerCase()}`;

  return (
    <article
      onClick={() => {
        window.location.href = to;
      }}
      className="bg-sand border border-accent rounded-xl p-6 shadow-md hover:shadow-xl transform hover:scale-[1.03] transition-all duration-300 ease-out animate-fadeInUp"
      role="region"
      aria-labelledby={cardId}
      data-aos="fade-up"
      data-aos-delay="1000"
    >
      {/* Image */}
      <img
        src={image}
        alt={alt}
        className="w-full h-64 object-cover rounded-md mb-2 shadow-sm self-center mx-auto"
        loading="lazy"
        data-aos="zoom-in"
        data-aos-delay="400"
      />

      {/* Title */}
      <h2
        id={cardId}
        className="text-2xl font-bold text-primary mb-2"
        data-aos="fade-down"
        data-aos-delay="400"
      >
        {title}
      </h2>

      {/* Description */}
      <div
        className="text-ink mb-4 text-left text-sm sm:text-base line-clamp-3"
        data-aos="fade-up"
        data-aos-delay="400"
      >
        {description}
      </div>

      {/* Button */}
      <NavLink
        to={to}
        className="inline-block bg-highlight text-bases px-4 py-2 rounded-md hover:bg-warm transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent text-sm font-medium"
        aria-label={`Learn more about ${title}`}
      >
        {button}
      </NavLink>
    </article>
  );
};

export default InfoCard;
