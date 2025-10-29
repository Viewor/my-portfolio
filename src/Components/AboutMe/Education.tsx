import React from "react";
import { FaGraduationCap } from "react-icons/fa"; // Using an education-related icon

// Define the type for a single education item
interface EducationItem {
  id: string; // or number
  degree: string;
  institution: string;
  period: string;
  details: string;
}

// Define the props for the Education component
interface EducationProps {
  educationList: EducationItem[]; // Array of education items
}

const Education: React.FC<EducationProps> = ({ educationList }) => (
  <section
    className="max-w-5xl mx-auto mt-16 px-4"
    data-aos="fade-up"
    aria-label="Education"
  >
    <h2 className="text-3xl font-extrabold text-primary mb-12 text-center font-heading">
      Education
    </h2>

    <div className="space-y-8">
      {educationList.map(({ id, degree, institution, period, details }) => (
        <div
          key={id}
          className="bg-sand border border-accent rounded-lg shadow-lg p-6 hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
        >
          <div className="flex items-center gap-4 mb-4">
            <FaGraduationCap className="text-4xl text-highlight" />
            <div>
              <h3 className="text-2xl font-bold text-primary">{degree}</h3>
              <h4 className="text-lg font-semibold text-highlight">{institution}</h4>
              <span className="text-sm text-accent italic">{period}</span>
            </div>
          </div>
          <p className="text-ink/90 leading-relaxed">{details}</p>
        </div>
      ))}
    </div>
  </section>
);

export default Education;
