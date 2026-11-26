import { ArrowUpRight, Database, Car, Layers } from "lucide-react";
import stockproDashboard from "../assets/stockpro-dashboard.png";

function Projects() {
  const projects = [
    {
      number: "01",
      title: "StockPro",
      category: "INVENTORY MANAGEMENT SYSTEM",
      description:
        "A business inventory management application designed to simplify stock control, sales tracking and daily business operations.",
      technologies: ["Python", "Flask", "MySQL", "HTML", "CSS"],
      features: [
        "Product and stock management",
        "Sales and payment tracking",
        "Supplier management",
        "Purchase order management"
      ],
      icon: <Database size={28} />,
      className: "stockpro",
      status: "Completed Development",
      image: stockproDashboard
    },
    {
      number: "02",
      title: "Motivara",
      category: "CAR DEALERSHIP PLATFORM",
      description:
        "A modern automotive dealership platform that helps manage vehicle listings, customer inquiries and dealership operations.",
      technologies: ["React", "Python", "Flask", "MySQL", "CSS"],
      features: [
        "Vehicle listings and search",
        "Admin vehicle management",
        "Vehicle image uploads",
        "Customer booking and inquiry functionality"
      ],
      icon: <Car size={28} />,
      className: "motivara",
      status: "In Development"
    }
  ];

  return (
    <section className="projects-section" id="projects">
      <div className="section-container">

        <div className="section-heading">
          <span className="section-label">03 — SELECTED WORK</span>

          <h2>
            Projects I've <span className="gradient-text">Built.</span>
          </h2>

          <p>
            A selection of real-world applications demonstrating
            my ability to turn business requirements into
            functional digital solutions.
          </p>
        </div>

        <div className="projects-grid">

          {projects.map((project) => (

            <article className="project-card" key={project.number}>

              <div
                className={`project-preview ${project.className} ${
                  project.image ? "has-screenshot" : ""
                }`}
              >

                {project.image && (
                  <img
                    src={project.image}
                    alt="StockPro inventory management dashboard"
                    className="project-screenshot"
                  />
                )}

                <div className="preview-top">
                  <div className="preview-brand">
                    {project.icon}
                    <span>{project.title}</span>
                  </div>

                  <span className="preview-number">
                    PROJECT {project.number}
                  </span>
                </div>

                {!project.image && (
                  <div className="preview-center">
                    <div className="preview-main-icon">
                      {project.icon}
                    </div>

                    <h3>{project.title}</h3>
                    <p>{project.category}</p>
                  </div>
                )}

                <div className="preview-bottom">
                  <span>FULL-STACK APPLICATION</span>
                  <Layers size={17} />
                </div>

              </div>

              <div className="project-content">

                <div className="project-meta">
                  <span>{project.category}</span>

                  <span className="project-status">
                    {project.status}
                  </span>
                </div>

                <h3>{project.title}</h3>

                <p className="project-description">
                  {project.description}
                </p>

                <div className="project-features">
                  {project.features.map((feature) => (
                    <div key={feature}>
                      <span className="feature-check">✓</span>
                      {feature}
                    </div>
                  ))}
                </div>

                <div className="project-technologies">
                  {project.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <div className="project-actions">
                  <a href="#contact" className="project-link">
                    Discuss Similar Project <ArrowUpRight size={17} />
                  </a>
                </div>

              </div>

            </article>

          ))}

        </div>

        <div className="projects-bottom">
          <span>Interested in building something similar?</span>

          <a href="#contact">
            Let's Work Together <ArrowUpRight size={17} />
          </a>
        </div>

      </div>
    </section>
  );
}

export default Projects;