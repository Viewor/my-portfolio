import React from "react";
import type { IconType } from "react-icons";

interface HobbyItem {
  icon: IconType;
  label: string;
}

interface HobbiesProps {
  hobbiesText?: string;
  hobbiesList: HobbyItem[];
}

const Hobbies: React.FC<HobbiesProps> = ({ hobbiesText, hobbiesList }) => (
  <section
    className="max-w-5xl mx-auto mt-20 mb-24 px-4"
    data-aos="fade-up"
    aria-label="Hobbies and Interests"
  >
    {/* Section Heading */}
    <h2 className="text-4xl font-extrabold text-center mb-8 font-heading">
      <span className="bg-gradient-to-r from-gradient-from via-via-color to-gradient-to bg-clip-text text-transparent">
        Hobbies & Interests
      </span>
    </h2>

    {/* Optional paragraph */}
    {hobbiesText && (
      <p className="max-w-3xl mx-auto text-center text-ink/90 mb-12 leading-relaxed text-base sm:text-lg">
        {hobbiesText}
      </p>
    )}

    {/* Hobbies Grid */}
    {hobbiesList?.length > 0 && (
      <ul
        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8 justify-items-center"
        role="list"
      >
        {hobbiesList.map(({ icon: Icon, label }, idx) => (
          <li
            key={idx}
            role="listitem"
            className="
              group relative flex flex-col items-center justify-center text-center
              bg-white dark:bg-bases border border-border rounded-xl
              shadow-md hover:shadow-lg hover:border-highlight/50
              transition-all duration-300 transform hover:-translate-y-1.5
              p-6
            "
          >
            {/* Icon Container */}
            <div
              className="
                flex items-center justify-center w-16 h-16 rounded-full
                bg-sand dark:bg-highlight/10 mb-3
                transition-all duration-300 group-hover:bg-highlight/10
              "
            >
              <Icon className="text-3xl text-highlight transition-transform duration-300 group-hover:scale-110" />
            </div>

            {/* Label */}
            <span
              className="
                text-base font-medium text-primary
                transition-all duration-300 group-hover:text-highlight
              "
            >
              {label}
            </span>

            {/* Subtle bottom accent line */}
            <div
              className="
                absolute bottom-0 left-0 h-[2px] w-0
                bg-gradient-to-r from-gradient-from via-via-color to-gradient-to
                rounded-b-xl transition-all duration-500 group-hover:w-full
              "
            />
          </li>
        ))}
      </ul>
    )}
  </section>
);

export default Hobbies;
