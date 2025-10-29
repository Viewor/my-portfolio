import { useEffect, useState } from "react";

const BackToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div aria-hidden={!isVisible}>
      {isVisible && (
        <button
          onClick={handleClick}
          aria-label="Back to top"
          data-aos="fade-up"
          className="fixed bottom-4 right-4 z-50 bg-highlight text-[16px] text-ink hover:bg-warm hover:text-base transition-all duration-300 ease-out px-4 py-2 rounded-full shadow-lg text-sm sm:text-base font-semibold backdrop-blur-md focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          ↑ Back to Top
        </button>
      )}
    </div>
  );
};

export default BackToTop;
