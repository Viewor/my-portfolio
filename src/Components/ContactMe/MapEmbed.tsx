const MapEmbed = () => (
  <section className="max-w-4xl mx-auto mt-16 fade-in-up">
    <h2 className="text-xl font-semibold text-primary text-center mb-6">Find Me Here</h2>
    <div className="rounded-lg overflow-hidden shadow-md">
      <iframe
        title="Google Map"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3303.228416715699!2d30.39788571521239!3d-29.621256981957045!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1ef5e42a8b0bcd7f%3A0x7ee51f4a1ed1d09d!2sEdendale%2C%20Pietermaritzburg!5e0!3m2!1sen!2sza!4v1695840890123!5m2!1sen!2sza"
        width="100%"
        height="320"
        loading="lazy"
        className="border-0"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  </section>
);

export default MapEmbed;
