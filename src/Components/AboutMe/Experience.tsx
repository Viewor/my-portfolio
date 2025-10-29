import React from "react";

// Define the type for a single experience item
interface ExperienceItem {
  id: string | number; // Allow both string and number types for id
  role: string;
  company: string;
  date: string;
  description: string;
}

// Define the props for the Experience component
interface ExperienceProps {
  experiences: ExperienceItem[]; // Array of experiences
}

const Experience: React.FC<ExperienceProps> = ({ experiences }) => (
  <section
    className="max-w-5xl mx-auto mt-16 px-4"
    data-aos="fade-up"
    aria-label="Professional Experience"
  >
    <h2 className="text-3xl font-extrabold text-primary mb-10 text-center font-heading">
      Professional Experience
    </h2>

    <div className="space-y-6">
      {experiences.map(({ id, role, company, date, description }) => (
        <div
          key={id} // Ensure 'id' is unique, this is critical for React list rendering
          className="bg-sand border border-accent rounded-lg shadow-md p-6 transition-all duration-300 hover:shadow-xl"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
            <h3 className="text-xl font-bold text-ink">{role}</h3>
            <span className="text-sm text-accent italic mt-1 sm:mt-0">{date}</span>
          </div>
          <h4 className="text-base font-semibold text-highlight mb-2">{company}</h4>
          <p className="text-ink/90 leading-relaxed">{description}</p>
        </div>
      ))}
    </div>
  </section>
);

export default Experience;
