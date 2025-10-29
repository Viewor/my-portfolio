import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import services from '../data/Services';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { FiMail } from 'react-icons/fi';

type Service = {
  title: string;
  icon: React.ReactNode;
  description: string;
  details?: string;
};

const Services = () => {
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  // Prevent scrolling when modal is open
  useEffect(() => {
    if (selectedService) document.body.classList.add("overflow-hidden");
    return () => document.body.classList.remove("overflow-hidden");
  }, [selectedService]);

  // Close on "Escape" key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedService(null);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  // Modal content (to be portaled)
  const modalContent = selectedService ? (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-title"
      onClick={(e) => e.target === e.currentTarget && setSelectedService(null)}
    >
      <div className="bg-bases max-w-md w-full rounded-lg p-6 shadow-lg relative animate-fade-in max-h-[90vh] overflow-y-auto">
        <button
          onClick={() => setSelectedService(null)}
          className="absolute top-4 right-4 text-accent hover:text-highlight text-xl focus:outline-none"
          aria-label="Close modal"
        >
          ✕
        </button>
        <div className="text-center space-y-4" id="service-title">
          <div className="text-5xl text-primary">{selectedService.icon}</div>
          <h4 className="text-2xl font-bold text-primary">{selectedService.title}</h4>
          <p className="text-ink text-sm leading-relaxed">
            {selectedService.details || selectedService.description}
          </p>
        </div>
      </div>
    </div>
  ) : null;

  return (
    <>
      <section
        id="services"
        className="bg-sand text-ink py-20 px-6 md:px-24"
        aria-labelledby="services-heading"
      >
        <div className="max-w-6xl mx-auto space-y-16">
          {/* Header */}
          <header className="text-center" data-aos="fade-up">
            <h2
              className="text-4xl font-bold mb-4 text-center border-b-4 border-highlight inline-block text-primary"
              data-aos="fade-up"
            >
              Services
            </h2>

            {/* Summary Paragraph */}
            <p
              className="max-w-3xl mx-auto text-center text-primary mb-12"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              I build easy-to-use and fast websites using popular tools like React and Vue. I create strong backend systems to handle your data safely and efficiently. I make sure your apps are secure with the latest protection methods. I also help with automatic testing and hosting to keep your projects running smoothly.
            </p>
          </header>

          {/* Grid of Services */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {services.map((service, index) => (
              <div
                key={index}
                onClick={() => setSelectedService(service)}
                className="group bg-bases border border-accent rounded-lg shadow-md p-6 text-center cursor-pointer transition-all hover:shadow-xl hover:border-highlight"
                data-aos="fade-up"
                data-aos-delay={index * 100}
                role="button"
                tabIndex={0}
                onKeyPress={(e) => e.key === 'Enter' && setSelectedService(service)}
              >
                <div className="text-4xl mb-4 text-highlight group-hover:text-primary transition-colors duration-300">
                  {service.icon}
                </div>
                <h3 className="text-xl font-semibold text-primary mb-2">{service.title}</h3>
                <p className="text-sm text-ink/90 line-clamp-3">{service.description}</p>
                <span className="mt-4 inline-block text-accent text-sm underline underline-offset-2 group-hover:text-highlight transition">
                  Learn more
                </span>
              </div>
            ))}
          </div>

          {/* Contact CTA */}
          <div
            className="mt-12 bg-gradient-to-r from-primary/10 to-primary/20 p-8 rounded-lg shadow-md text-center"
            data-aos="fade-up"
          >
            <h3 className="text-2xl font-bold text-primary mb-4">
              Let's Bring Your Vision to Life
            </h3>
            <p className="text-accent mb-6">
              Ready to collaborate or curious how I can help? Reach out today.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 bg-highlight text-ink font-semibold px-6 py-3 rounded-full shadow hover:bg-warm transition duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <FiMail className="text-xl" /> Contact Me
            </a>
          </div>
        </div>
      </section>

      {/* Portal the modal to document.body */}
      {createPortal(modalContent, document.body)}
    </>
  );
};

export default Services;