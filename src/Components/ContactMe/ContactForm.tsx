import { useState, type ChangeEvent, type FormEvent } from "react";

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const ContactForm = () => {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [success, setSuccess] = useState(false);

  const validate = (): FormErrors => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) newErrors.name = "Name is required.";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid.";
    }
    if (!formData.subject.trim()) newErrors.subject = "Subject is required.";
    if (!formData.message.trim()) newErrors.message = "Message is required.";

    return newErrors;
  };

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length === 0) {
      // Integrate your email sending service here (e.g., EmailJS, Formspree, etc.)
      setSuccess(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
    } else {
      setErrors(validationErrors);
      setSuccess(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-xl mx-auto bg-sand border border-accent rounded-lg p-8 shadow-md fade-in-up"
      noValidate
      aria-label="Contact form"
    >
      <h2 className="text-2xl font-semibold text-primary mb-6 text-center">
        Send a Message
      </h2>

      {/* Name Field */}
      <label className="block mb-4">
        <span className="text-primary font-medium">Name</span>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className={`mt-1 block w-full rounded-md border border-accent bg-bases px-3 py-2 text-ink placeholder:text-accent focus:outline-none focus:ring-2 focus:ring-highlight ${
            errors.name ? "border-warm" : ""
          }`}
          placeholder="Your name"
          aria-invalid={!!errors.name}
          aria-describedby="name-error"
        />
        {errors.name && (
          <span id="name-error" className="text-warm text-sm mt-1 block">
            {errors.name}
          </span>
        )}
      </label>

      {/* Email Field */}
      <label className="block mb-4">
        <span className="text-primary font-medium">Email</span>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className={`mt-1 block w-full rounded-md border border-accent bg-bases px-3 py-2 text-ink placeholder:text-accent focus:outline-none focus:ring-2 focus:ring-highlight ${
            errors.email ? "border-warm" : ""
          }`}
          placeholder="your.email@example.com"
          aria-invalid={!!errors.email}
          aria-describedby="email-error"
        />
        {errors.email && (
          <span id="email-error" className="text-warm text-sm mt-1 block">
            {errors.email}
          </span>
        )}
      </label>

      {/* Subject Field */}
      <label className="block mb-4">
        <span className="text-primary font-medium">Subject</span>
        <input
          type="text"
          name="subject"
          value={formData.subject}
          onChange={handleChange}
          className={`mt-1 block w-full rounded-md border border-accent bg-bases px-3 py-2 text-ink placeholder:text-accent focus:outline-none focus:ring-2 focus:ring-highlight ${
            errors.subject ? "border-warm" : ""
          }`}
          placeholder="Subject"
          aria-invalid={!!errors.subject}
          aria-describedby="subject-error"
        />
        {errors.subject && (
          <span id="subject-error" className="text-warm text-sm mt-1 block">
            {errors.subject}
          </span>
        )}
      </label>

      {/* Message Field */}
      <label className="block mb-6">
        <span className="text-primary font-medium">Message</span>
        <textarea
          name="message"
          rows={5}
          value={formData.message}
          onChange={handleChange}
          className={`mt-1 block w-full rounded-md border border-accent bg-bases px-3 py-2 text-ink placeholder:text-accent focus:outline-none focus:ring-2 focus:ring-highlight ${
            errors.message ? "border-warm" : ""
          }`}
          placeholder="Write your message here..."
          aria-invalid={!!errors.message}
          aria-describedby="message-error"
        />
        {errors.message && (
          <span id="message-error" className="text-warm text-sm mt-1 block">
            {errors.message}
          </span>
        )}
      </label>

      {/* Success Message */}
      {success && (
        <p className="mb-4 text-highlight font-semibold text-center">
          Thank you! Your message has been sent.
        </p>
      )}

      {/* Submit Button */}
      <button
        type="submit"
        className="w-full bg-warm hover:bg-highlight text-base-100 font-semibold py-3 rounded-md transition-colors"
      >
        Send Message
      </button>
    </form>
  );
};

export default ContactForm;
