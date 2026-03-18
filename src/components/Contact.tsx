export default function Contact() {
  return (
    <section
      id="contact"
      className="py-5 text-center"
      data-aos="fade-up"
      style={{ backgroundColor: "rgba(255,255,255,0.9)" }}
    >
      <div className="container-fluid" style={{ maxWidth: '1200px', margin: '0 auto', paddingLeft: '8px', paddingRight: '8px' }}>
      <h2
        className="mb-4"
        style={{ color: "#000", fontSize: '2.5rem', fontWeight: '600', lineHeight: '1.3' }}
      >
        Contact
      </h2>

      <p className="mb-2">
        <span style={{ color: "#C47A2C", fontSize: '1.1rem', fontWeight: '500' }}>Email:</span> <span style={{ color: "#2F4F4F" }}>youremail@example.com</span>
      </p>

      <p className="mb-2">
        <span style={{ color: "#C47A2C", fontSize: '1.1rem', fontWeight: '500' }}>LinkedIn:</span> <span style={{ color: "#2F4F4F" }}>linkedin.com/in/yourprofile</span>
      </p>

      <p>
        <span style={{ color: "#C47A2C", fontSize: '1.1rem', fontWeight: '500' }}>GitHub:</span> <span style={{ color: "#2F4F4F" }}>github.com/yourgithub</span>
      </p>
      </div>
    </section>
  );
}
