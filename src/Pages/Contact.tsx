import { useEffect } from "react";
import ContactHeader from "../Components/ContactMe/ContactHeader";
import IntroParagraph from "../Components/ContactMe/IntroParagraph";
import ContactCard from "../Components/ContactMe/ContactCard";
import SocialLinks from "../Components/ContactMe/SocialLinks";
import ContactForm from "../Components/ContactMe/ContactForm";
import MapEmbed from "../Components/ContactMe/MapEmbed";
import CTASection from "../Components/ContactMe/CTASection";

import { FaWhatsapp, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

const Contact = () => {
  useEffect(() => {
    const elements = document.querySelectorAll(".fade-in-up");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fadeInUp");
          }
        });
      },
      { threshold: 0.1 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <main className="bg-bases min-h-screen text-ink px-6 py-20 animate-fade-in">
      <section className="max-w-4xl mx-auto text-center mb-12 fade-in-up">
        <ContactHeader />
      </section>

      <IntroParagraph />

      <section
        className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 fade-in-up"
        aria-label="Contact Methods"
      >
        <ContactCard
          icon={<FaWhatsapp className="text-highlight text-5xl" />}
          title="Call or WhatsApp"
          detail="(+27) 74 660 9943"
        />

        <ContactCard
          icon={<FaEnvelope className="text-highlight text-5xl" />}
          title="Email"
          detail="vuyodlamean@gmail.com"
        />

        <ContactCard
          icon={<FaMapMarkerAlt className="text-highlight text-5xl" />}
          title="Location"
          detail="Edendale, Pietermaritzburg"
        />
      </section>

      <SocialLinks />

      <ContactForm />

      <MapEmbed />

      <CTASection />
    </main>
  );
};

export default Contact;
