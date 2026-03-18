import { experiences } from "./data";

export default function Experience() {
  return (
    <section id="experience" className="py-5" style={{ backgroundColor: "rgba(255,255,255,0.9)" }} data-aos="fade-up">
      <div className="container-fluid" style={{ maxWidth: '1200px', margin: '0 auto', paddingLeft: '8px', paddingRight: '8px' }}>
        <h2 className="mb-4" style={{ color: "#000", fontSize: '2.5rem', fontWeight: '600', lineHeight: '1.3' }}>Experience</h2>

        <div className="row g-4">
          {experiences.map((item) => (
            <div className="col-md-6" key={item.role}>
              <div className="card h-100 border-0 shadow-sm rounded-4">
                <div className="card-body p-4">
                  <h5 className="mb-1" style={{ color: "#C47A2C", fontSize: '1.4rem', fontWeight: '600' }}>{item.role}</h5>
                  <p className="mb-1" style={{ color: "#C47A2C", fontSize: '1.1rem', fontWeight: '500' }}>
                    {item.company}
                  </p>
                  <p className="small mb-2" style={{ color: "#333333", fontSize: '0.9rem' }}>{item.period}</p>
                  <p className="mb-0" style={{ color: "#2F4F4F", fontSize: '1rem', lineHeight: '1.6' }}>{item.details}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
