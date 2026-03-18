import { skills } from "./data";

export default function Skills() {
  const frontendSkills = ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Bootstrap"];
  const backendSkills = ["PHP", "Java", "Python", "Laravel", "WordPress", "Git", "MySQL"];
  const supportSkills = ["Technical Support", "Communication", "Problem Solving", "Adaptability", "Teamwork"];

  return (
    <section id="skills" className="py-5" style={{ backgroundColor: "rgba(255,255,255,0.9)" }} data-aos="fade-up">
      <div className="container-fluid" style={{ maxWidth: '1200px', margin: '0 auto', paddingLeft: '8px', paddingRight: '8px' }}>
        <h2 className="mb-4" style={{ color: "#000", fontSize: '2.5rem', fontWeight: '600', lineHeight: '1.3' }}>Skills</h2>

        <div className="row g-4">
          <div className="col-md-6 col-lg-4">
            <div className="card h-100 border-0 shadow-sm rounded-4">
              <div className="card-body p-4">
                <h5 className="mb-3" style={{ color: "#C47A2C", fontSize: '1.4rem', fontWeight: '600' }}>Frontend</h5>
                <div className="d-flex flex-wrap gap-2">
                  {skills
                    .filter((skill) => frontendSkills.includes(skill))
                    .map((skill) => (
                      <span
                        key={skill}
                        className="badge px-3 py-2"
                        style={{ backgroundColor: "#F5DEB3", color: "#C47A2C" }}
                      >
                        {skill}
                      </span>
                    ))}
                </div>
              </div>
            </div>
          </div>

          <div className="col-md-6 col-lg-4">
            <div className="card h-100 border-0 shadow-sm rounded-4">
              <div className="card-body p-4">
                <h5 className="mb-3" style={{ color: "#C47A2C", fontSize: '1.4rem', fontWeight: '600' }}>Backend & Tools</h5>
                <div className="d-flex flex-wrap gap-2">
                  {skills
                    .filter((skill) => backendSkills.includes(skill))
                    .map((skill) => (
                      <span
                        key={skill}
                        className="badge px-3 py-2"
                        style={{ backgroundColor: "#f0fdf4", color: "#16a34a" }}
                      >
                        {skill}
                      </span>
                    ))}
                </div>
              </div>
            </div>
          </div>

          <div className="col-md-6 col-lg-4">
            <div className="card h-100 border-0 shadow-sm rounded-4">
              <div className="card-body p-4">
                <h5 className="mb-3" style={{ color: "#C47A2C", fontSize: '1.4rem', fontWeight: '600' }}>Support Skills</h5>
                <div className="d-flex flex-wrap gap-2">
                  {supportSkills.map((skill) => (
                    <span
                      key={skill}
                      className="badge px-3 py-2"
                      style={{ backgroundColor: "#fef3c7", color: "#d97706" }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}