const ContactForm = () => {
  return (
    <form
      className="fade-in-up opacity-0 bg-sand p-6 rounded-xl shadow-lg max-w-md mx-auto"
      aria-label="Contact form"
    >
      <label htmlFor="name" className="sr-only">Name</label>
      <input
        id="name"
        type="text"
        required
        placeholder="Name"
        className="bg-bases text-ink placeholder:text-accent p-3 rounded-md mb-4 w-full focus-visible:ring-2 focus-visible:ring-highlight"
      />

      <label htmlFor="email" className="sr-only">Email</label>
      <input
        id="email"
        type="email"
        required
        placeholder="Email"
        className="bg-bases text-ink placeholder:text-accent p-3 rounded-md mb-4 w-full focus-visible:ring-2 focus-visible:ring-highlight"
      />

      <label htmlFor="message" className="sr-only">Message</label>
      <textarea
        id="message"
        required
        placeholder="Message"
        className="bg-bases text-ink placeholder:text-accent p-3 rounded-md min-h-[100px] mb-4 w-full focus-visible:ring-2 focus-visible:ring-highlight resize-none"
      />

      <button
        type="submit"
        className="bg-highlight text-base text-ink font-semibold px-4 py-2 rounded-md hover:bg-warm transition-all duration-300 w-full"
      >
        Submit
      </button>
    </form>
  );
};

export default ContactForm;
