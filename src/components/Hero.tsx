import profile from "../assets/pic.jpg";
import olfuLogo from "../assets/olfu logo.jpg";

export default function Hero() {
  return (
    <section
      id="home"
      className="py-5"
      style={{ backgroundColor: "rgba(255,255,255,0.9)" }}
      data-aos="fade-up"
    >
      <div className="container-fluid" style={{ maxWidth: '1200px', margin: '0 auto', paddingLeft: '8px', paddingRight: '8px' }}>
        <div className="row align-items-center g-4">

          {/* LEFT SIDE - INTRO */}
          <div className="col-lg-7">
            <span
              className="badge mb-3 px-3 py-2 d-inline-flex align-items-center"
              style={{ backgroundColor: "#E6E6FA", color: "#7B3FE4", fontSize: '0.9rem', fontWeight: '500' }}
            >
              <img
                src={olfuLogo}
                alt="Our Lady of Fatima University"
                style={{ width: '30px', height: '30px', marginRight: '6px', objectFit: 'contain' }}
              />
              Computer Science Graduate at Our Lady of Fatima University
            </span>

            <h1
              className="fw-bold mb-3"
              style={{ color: "#000", fontSize: '3rem', lineHeight: '1.2', fontWeight: '700' }}
            >
              Hi, I’m Marc Nazarene Castillo
            </h1>

            <p className="mb-4" style={{ color: "#2F4F4F", fontSize: '1.2rem', lineHeight: '1.6', fontWeight: '400' }}>
              A React, TypeScript, and Bootstrap-based aspiring developer with
              knowledge in web development, technical support, and customer service.
            </p>

            <div className="d-flex flex-wrap justify-content-center gap-2">
  <a
    href="#projects"
    className="btn px-4 text-white"
    style={{ backgroundColor: "#7B3FE4", border: "none" }}
  >
    View Projects
  </a>

  <a
    href="#contact"
    className="btn px-4"
    style={{
      color: "#7B3FE4",
      border: "1px solid #7B3FE4",
      backgroundColor: "white",
    }}
  >
    Contact Me
  </a>
</div>
          </div>

          {/* RIGHT SIDE */}
          <div className="col-lg-5 text-center">

            {/* PROFILE IMAGE */}
            <img
    src={profile}
  alt="Marc Nazarene Castillo"
  className="img-fluid rounded-circle mb-4"
  style={{
    width: "400px",
    height: "400px",
    objectFit: "cover",
    border: "5px solid white",
    boxShadow: "0 8px 25px rgba(0,0,0,0.15)"
  }}
/>

            {/* QUICK OVERVIEW CARD */}
            <div className="card border-0 shadow-sm rounded-4">
              <div className="card-body p-4">
                <h5 className="mb-3" style={{ fontSize: '1.5rem', fontWeight: '600' }}>Quick Overview</h5>

                <div className="row g-3">
                  <div className="col-6">
                    <div className="p-3 rounded-3 text-center h-100 bg-light stat-card">
                      <h4 className="mb-1" style={{ color: "#C47A2C", fontSize: '1.8rem', fontWeight: '700' }}>3+</h4>
                      <small className="text-muted" style={{ fontSize: '0.8rem', color: "#333333" }}>Projects</small>
                    </div>
                  </div>

                  <div className="col-6">
                    <div className="p-3 rounded-3 text-center h-100 bg-light stat-card">
                      <h4 className="mb-1" style={{ color: "#C47A2C", fontSize: '1.8rem', fontWeight: '700' }}>6+</h4>
                      <small className="text-muted" style={{ fontSize: '0.8rem', color: "#333333" }}>Tech Skills</small>
                    </div>
                  </div>

                  <div className="col-6">
                    <div className="p-3 rounded-3 text-center h-100 bg-light stat-card">
                      <h4 className="mb-1" style={{ color: "#C47A2C", fontSize: '1.8rem', fontWeight: '700' }}>1</h4>
                      <small className="text-muted" style={{ fontSize: '0.8rem', color: "#333333" }}>Internship</small>
                    </div>
                  </div>

                  <div className="col-6">
                    <div className="p-3 rounded-3 text-center h-100 bg-light stat-card">
                      <h4 className="mb-1" style={{ color: "#C47A2C", fontSize: '1.8rem', fontWeight: '700' }}>CS</h4>
                      <small className="text-muted" style={{ fontSize: '0.8rem', color: "#333333" }}>Graduate</small>
                    </div>
                  </div>
                </div>

              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
