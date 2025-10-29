import type { ReactNode } from "react";

interface ContactCardProps {
  icon: ReactNode;
  title: string;
  detail: string;
}

const ContactCard = ({ icon, title, detail }: ContactCardProps) => {
  return (
    <article
      className="fade-in-up opacity-0 bg-sand border border-accent rounded-xl p-6 text-center shadow-md hover:shadow-xl hover:scale-[1.02] transition-all duration-300 ease-out"
      role="region"
      aria-label={`Contact method: ${title}`}
    >
      <div className="mb-5 flex justify-center">
        {icon}
      </div>

      <h3 className="text-xl font-semibold text-primary tracking-wide">
        {title}
      </h3>

      <p className="mt-3 text-base font-medium text-ink">
        {detail}
      </p>
    </article>
  );
};

export default ContactCard;
