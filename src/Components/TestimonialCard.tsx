import type { FC } from "react";

interface TestimonialCardProps {
  name: string;
  role: string;
  image: string;
  quote: string;
  delay?: number; // optional for AOS animation delay
}

const TestimonialCard: FC<TestimonialCardProps> = ({
  name,
  role,
  image,
  quote,
  delay = 0,
}) => {
  return (
    <div
      className="bg-sand text-ink border border-accent rounded-xl p-6 shadow-md transition-transform duration-300 hover:scale-[1.03] hover:shadow-lg ease-out fade-in-up opacity-0"
      data-aos="fade-up"
      data-aos-delay={delay}
      role="article"
      aria-label={`Testimonial from ${name}`}
    >
      {/* Header */}
      <div className="flex items-center gap-4 mb-4">
        <img
          src={image}
          alt={`Portrait of ${name}`}
          className="w-14 h-14 rounded-full object-cover border-2 border-highlight shadow-md transition duration-300 hover:scale-105"
          loading="lazy"
        />
        <div>
          <h3 className="text-lg font-semibold text-primary leading-tight">
            {name}
          </h3>
          <p className="text-sm text-accent">{role}</p>
        </div>
      </div>

      {/* Quote */}
      <blockquote className="text-sm text-ink/80 italic leading-relaxed border-l-4 border-accent pl-4">
        “{quote}”
      </blockquote>
    </div>
  );
};

export default TestimonialCard;
