export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg bg-white sticky-top py-3">
      <div className="container-fluid px-4">

        <a
          className="navbar-brand fw-bold"
          href="#home"
          style={{ color: "#C47A2C" }}
        >
          🚀 Marc Portfolio
        </a>

        <button
          className="navbar-toggler border-0 shadow-none"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-lg-center">
            <li className="nav-item">
              <a className="nav-link text-dark" href="#about">About</a>
            </li>
            <li className="nav-item">
              <a className="nav-link text-dark" href="#skills">Skills</a>
            </li>
            <li className="nav-item">
              <a className="nav-link text-dark" href="#projects">Projects</a>
            </li>
            <li className="nav-item">
              <a className="nav-link text-dark" href="#experience">Experience</a>
            </li>
            <li className="nav-item">
              <a className="nav-link text-dark" href="#contact">Contact</a>
            </li>
            <li className="nav-item ms-lg-3 mt-2 mt-lg-0">
              <a
                className="btn btn-sm text-white"
                href="/resume.pdf"
                style={{ backgroundColor: "#7B3FE4", border: "none" }}
              >
                Download CV
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
