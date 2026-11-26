import {
  Monitor,
  Code2,
  Database,
  ShoppingCart,
  ArrowUpRight
} from "lucide-react";

function Services() {

  const services = [
    {
      number: "01",
      icon: <Monitor />,
      title: "Website Development",
      description:
        "Modern, responsive business websites designed to provide an excellent experience across desktop, tablet and mobile devices.",
      tags: ["React", "JavaScript", "CSS"]
    },
    {
      number: "02",
      icon: <Code2 />,
      title: "Frontend Development",
      description:
        "Interactive user interfaces with clean layouts, smooth navigation and engaging visual experiences.",
      tags: ["React", "HTML", "CSS"]
    },
    {
      number: "03",
      icon: <Database />,
      title: "Full-Stack Development",
      description:
        "Complete web applications with backend functionality, API integration, authentication and database management.",
      tags: ["Python", "Flask", "MySQL"]
    },
    {
      number: "04",
      icon: <ShoppingCart />,
      title: "Business Management Systems",
      description:
        "Custom applications for inventory management, product tracking, sales operations and business workflows.",
      tags: ["Flask", "MySQL", "Python"]
    }
  ];

  return (
    <section className="services-section" id="services">

      <div className="section-container">

        <div className="section-heading">
          <span className="section-label">02 — WHAT I DO</span>

          <h2>
            Services I <span className="gradient-text">Offer.</span>
          </h2>

          <p>
            Practical development services designed to help businesses
            establish and improve their digital presence.
          </p>
        </div>

        <div className="services-grid">

          {services.map((service) => (

            <div className="service-card" key={service.number}>

              <div className="service-top">
                <span>{service.number}</span>
                <div className="service-icon">{service.icon}</div>
              </div>

              <h3>{service.title}</h3>

              <p>{service.description}</p>

              <div className="service-tags">
                {service.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>

              <a href="#contact" className="service-link">
                Discuss a Project <ArrowUpRight size={17} />
              </a>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Services;