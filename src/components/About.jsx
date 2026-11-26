import { ArrowUpRight, Code2, Database, Laptop, Rocket } from "lucide-react";

function About() {
  return (
    <section className="about-section" id="about">
      <div className="section-container">

        <div className="section-heading">
          <span className="section-label">01 — ABOUT ME</span>
          <h2>
            Turning Ideas Into
            <br />
            <span className="gradient-text">Digital Solutions.</span>
          </h2>
        </div>

        <div className="about-grid">

          <div className="about-text">
            <p className="about-intro">
              I'm <strong>Sean Gumo</strong>, a Full-Stack Web Developer
              passionate about creating modern websites and practical
              software solutions.
            </p>

            <p>
              I enjoy transforming ideas into functional digital products.
              From responsive business websites to database-driven
              applications, I focus on building solutions that are
              reliable, user-friendly and easy to maintain.
            </p>

            <p>
              My experience includes working with React, JavaScript,
              Python, Flask and MySQL. I have developed projects involving
              inventory management and automotive dealership platforms.
            </p>

            <a href="#projects" className="about-link">
              Explore My Projects <ArrowUpRight size={18} />
            </a>
          </div>

          <div className="about-cards">

            <div className="about-card">
              <Code2 />
              <h3>Frontend Development</h3>
              <p>Modern, responsive and interactive user interfaces.</p>
            </div>

            <div className="about-card">
              <Database />
              <h3>Backend Development</h3>
              <p>Reliable server-side applications and database systems.</p>
            </div>

            <div className="about-card">
              <Laptop />
              <h3>Business Applications</h3>
              <p>Practical software that helps businesses manage operations.</p>
            </div>

            <div className="about-card">
              <Rocket />
              <h3>Continuous Learning</h3>
              <p>Always improving my skills and exploring new technologies.</p>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

export default About;