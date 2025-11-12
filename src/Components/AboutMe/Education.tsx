import React from "react";
import { FaGraduationCap } from "react-icons/fa";

interface EducationItem {
  id: string | number;
  degree: string;
  institution: string;
  period: string;
  details: string;
}

interface EducationProps {
  educationList: EducationItem[];
}

const Education: React.FC<EducationProps> = ({ educationList }) => (
  <section
    className="max-w-5xl mx-auto mt-20 px-4"
    data-aos="fade-up"
    aria-label="Education"
  >
    {/* Section Title */}
    <h2 className="text-4xl font-extrabold text-center mb-14 font-heading">
      <span className="bg-gradient-to-r from-gradient-from via-via-color to-gradient-to bg-clip-text text-transparent">
        Education
      </span>
    </h2>

    <div className="relative border-l border-gradient-from/40 pl-6 space-y-10">
      {educationList.map(({ id, degree, institution, period, details }) => (
        <div
          key={id}
          className="relative bg-white dark:bg-bases border border-border rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 group"
        >
          {/* Timeline Dot */}
          <div className="absolute -left-[10px] top-6 w-4 h-4 bg-gradient-to-r from-gradient-from via-via-color to-gradient-to rounded-full border-2 border-white dark:border-bases group-hover:scale-125 transition-transform" />

          {/* Header Row */}
          <div className="flex items-start sm:items-center justify-between gap-4 mb-3">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-full bg-sand dark:bg-highlight/10">
                <FaGraduationCap className="text-2xl text-highlight" />
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-primary group-hover:text-gradient-to-r from-gradient-from via-via-color to-gradient-to transition-colors">
                  {degree}
                </h3>
                <h4 className="text-base font-semibold text-highlight">{institution}</h4>
              </div>
            </div>
            <span className="text-sm text-accent italic font-medium bg-sand px-3 py-1 rounded-full whitespace-nowrap">
              {period}
            </span>
          </div>

          {/* Details */}
          <p className="text-ink/90 leading-relaxed text-sm sm:text-base">{details}</p>

          {/* Hover Accent Line */}
          <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-gradient-from via-via-color to-gradient-to rounded-b-xl transition-all duration-500 group-hover:w-full" />
        </div>
      ))}
    </div>
  </section>
);

export default Education;
