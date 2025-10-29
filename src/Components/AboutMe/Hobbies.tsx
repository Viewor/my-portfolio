import React from "react";
import type { IconType } from "react-icons";

// Define the type for a single hobby item
interface HobbyItem {
  icon: IconType; // Icon from react-icons
  label: string;
}

// Define the props for the Hobbies component
interface HobbiesProps {
  hobbiesText?: string; // Optional text for a personalized story
  hobbiesList: HobbyItem[]; // Array of hobbies
}

const Hobbies: React.FC<HobbiesProps> = ({ hobbiesText, hobbiesList }) => (
  <section
    className="max-w-5xl mx-auto mt-16 mb-20 px-4"
    data-aos="fade-up"
    aria-label="Hobbies and Interests"
  >
    <h2 className="text-3xl font-extrabold text-primary mb-6 text-center font-heading">
      Hobbies & Interests
    </h2>

    {/* Optional paragraph for personalized story */}
    {hobbiesText && (
      <p className="max-w-3xl mx-auto text-center text-ink/90 mb-10 leading-relaxed">
        {hobbiesText}
      </p>
    )}

    {/* Grid layout for icon-based hobbies */}
    {hobbiesList?.length > 0 && (
      <ul
        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 justify-items-center text-ink"
        role="list" // Use a list role for accessibility
      >
        {hobbiesList.map(({ icon: Icon, label }, idx) => (
          <li
            key={idx}
            className="flex flex-col items-center text-center p-4 bg-sand border border-accent rounded-lg shadow hover:shadow-lg transition-all duration-300"
            role="listitem" // Use a listitem role for each hobby
          >
            <Icon className="text-3xl text-highlight mb-2" />
            <span className="text-base font-medium">{label}</span>
          </li>
        ))}
      </ul>
    )}
  </section>
);

export default Hobbies;
