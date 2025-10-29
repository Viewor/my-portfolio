import type{ ReactNode } from "react";

interface ContactCardProps {
  icon: ReactNode;
  title: string;
  detail: string;
}

const ContactCard: React.FC<ContactCardProps> = ({ icon, title, detail }) => {
  return (
    <article
      className="fade-in-up opacity-0 bg-sand border border-accent rounded-xl p-6 text-center shadow-sm hover:shadow-xl hover:scale-[1.02] transition-all duration-300 ease-out"
      role="region"
      aria-label={`Contact method: ${title}`}
    >
      <div className="mb-4 flex justify-center text-highlight text-5xl">
        {icon}
      </div>
      <h3 className="text-xl font-semibold text-primary mb-2">{title}</h3>
      <p className="text-ink text-sm">{detail}</p>
    </article>
  );
};

export default ContactCard;
