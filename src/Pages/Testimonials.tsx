import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import TestimonialCard from "../Components/TestimonialCard";
import me from "../assets/vuyo_a.jpg";

// Testimonials data
const testimonials = [
  {
    name: "Thando M.",
    role: "Product Manager",
    image: me,
    quote:
      "Vuyolwethu’s attention to detail and design intuition elevated our entire platform.",
    delay: 100,
  },
  {
    name: "Sipho D.",
    role: "Lead Developer",
    image: me,
    quote:
      "Modular, scalable, and beautifully branded — his code is as elegant as his UI.",
    delay: 200,
  },
  {
    name: "Naledi K.",
    role: "UX Researcher",
    image: me,
    quote:
      "Working with Vuyo felt like collaborating with a creative partner, not just a developer.",
    delay: 300,
  },
];

const Testimonials = () => {
  useEffect(() => {
    AOS.init({ duration: 800, once: true, easing: "ease-out-cubic" });
  }, []);

  return (
    <main
      className="bg-base text-ink py-16 animate-fade-in"
      aria-labelledby="testimonial-heading"
    >
      {/* Header */}
      <section
        className="max-w-4xl mx-auto text-center mb-16"
        data-aos="fade-down"
      >
        <h1
          id="testimonial-heading"
          className="text-4xl font-extrabold text-primary mb-2"
        >
          Testimonials
        </h1>
        <p className="text-accent text-lg">
          Words from collaborators, clients, and creative partners.
        </p>
      </section>

      {/* Testimonials Grid */}
      <section
        className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        aria-label="Client Testimonials"
      >
        {testimonials.map((testimonial, index) => (
          <TestimonialCard
            key={index}
            {...testimonial}
            data-aos="fade-up"
            data-aos-delay={testimonial.delay}
          />
        ))}
      </section>
    </main>
  );
};

export default Testimonials;
