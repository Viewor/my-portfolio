import React from "react";

interface ExperienceItem {
  id: string | number;
  role: string;
  company: string;
  date: string;
  description: string;
}

interface ExperienceProps {
  experiences: ExperienceItem[];
}

const Experience: React.FC<ExperienceProps> = ({ experiences }) => (
  <section
    className="mx-auto mt-10 md:mt-20 md:px-4"
    data-aos="fade-up"
    aria-label="Professional Experience"
  >
    <h2 className="text-2xl md:text-4xl font-extrabold text-center mb-14 font-heading">
      <span className="bg-gradient-to-r from-gradient-from via-via-color to-gradient-to bg-clip-text text-transparent">
        Professional Experience
      </span>
    </h2>

    <div className="relative border-l border-gradient-from/40 pl-3 md:pl-6 space-y-10">
      {experiences.map(({ id, role, company, date, description }) => (
        <div
          key={id}
          className="relative bg-white dark:bg-bases border border-border rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 group"
        >
          {/* Timeline Dot */}
          <div className="absolute -left-[10px] top-6 w-4 h-4 bg-gradient-to-r from-gradient-from via-via-color to-gradient-to rounded-full border-2 border-white dark:border-bases group-hover:scale-125 transition-transform" />

          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
            <h3 className="text-xl sm:text-2xl font-bold text-primary group-hover:text-gradient-to-r from-gradient-from via-via-color to-gradient-to transition-colors">
              {role}
            </h3>
            <span className="text-sm text-accent italic font-medium bg-sand px-3 py-1 rounded-full whitespace-nowrap">
              {date}
            </span>
          </div>

          <h4 className="text-base font-semibold text-highlight mb-3">
            {company}
          </h4>

          <p className="text-ink/90 leading-relaxed text-sm sm:text-base">
            {description}
          </p>

          {/* Bottom Accent Bar */}
          <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-gradient-from via-via-color to-gradient-to rounded-b-xl transition-all duration-500 group-hover:w-full" />
        </div>
      ))}
    </div>
  </section>
);

export default Experience;
