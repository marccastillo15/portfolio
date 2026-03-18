import { projects } from "./data";

export default function Projects() {
  return (
    <section id="projects" className="py-5" style={{ backgroundColor: "rgba(255,255,255,0.9)" }} data-aos="fade-up">
      <div className="container-fluid" style={{ maxWidth: '1200px', margin: '0 auto', paddingLeft: '8px', paddingRight: '8px' }}>
        <h2 className="mb-4" style={{ color: "#000", fontSize: '2.5rem', fontWeight: '600', lineHeight: '1.3' }}>Projects</h2>

        <div className="row g-4">
          {projects.map((project) => (
            <div className="col-md-6 col-lg-4" key={project.title}>
              <div className="card h-100 border-0 shadow-sm rounded-4">
                <div className="card-body p-4 d-flex flex-column">
                  
                  <h5 className="mb-3" style={{ color: "#C47A2C", fontSize: '1.4rem', fontWeight: '600' }}>{project.title}</h5>

                  <p className="flex-grow-1" style={{ color: "#2F4F4F", fontSize: '1rem', lineHeight: '1.6', fontWeight: '400' }}>
                    {project.description}
                  </p>

                  <div className="d-flex flex-wrap gap-2 mt-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="badge px-3 py-2"
                        style={{
                          backgroundColor: "#5F9EA0",
                          color: "white",
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* GitHub Button */}
                  <div className="mt-4">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-sm w-100 text-white"
                      style={{
                        backgroundColor: "#38bdf8",
                        border: "none",
                      }}
                    >
                      View on GitHub
                    </a>
                  </div>

                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
