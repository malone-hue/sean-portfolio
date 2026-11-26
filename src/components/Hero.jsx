import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  Sparkles,
} from "lucide-react";

import { FaGithub, FaLinkedin } from "react-icons/fa";

function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-background">
        <div className="glow glow-one"></div>
        <div className="glow glow-two"></div>
        <div className="grid-overlay"></div>
      </div>

      <div className="hero-content">

        <div className="availability">
          <span className="status-dot"></span>
          AVAILABLE FOR FREELANCE WORK
        </div>

        <h1>
          Building Digital
          <br />
          Experiences That
          <br />
          <span className="gradient-text">Matter.</span>
        </h1>

        <p className="hero-description">
          Hi, I'm <strong>Sean Gumo</strong>. A Full-Stack Web Developer
          passionate about building modern, responsive and powerful
          digital experiences that help businesses grow.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-button">
            Explore My Work <ArrowUpRight size={19} />
          </a>

          <a href="#contact" className="secondary-button">
            Let's Talk
          </a>
        </div>

        <div className="hero-socials">
          <span>FOLLOW ME</span>

          <a
            href="https://github.com/malone-hue"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
          >
            <FaGithub size={19} />
          </a>

          <a
            href="https://www.linkedin.com/in/sean-gumo-0576bb381/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
          >
            <FaLinkedin size={19} />
          </a>
        </div>

      </div>

      <div className="hero-visual">

        <div className="visual-glow"></div>

        <div className="code-card">

          <div className="code-header">
            <div className="window-dots">
              <span></span>
              <span></span>
              <span></span>
            </div>

            <span>developer.js</span>
            <Sparkles size={17} />
          </div>

          <div className="code-content">
            <div><span className="code-purple">const</span> developer = {"{"}</div>
            <div className="code-indent">
              <span className="code-blue">name:</span> <span className="code-green">"Sean Gumo"</span>,
            </div>
            <div className="code-indent">
              <span className="code-blue">role:</span> <span className="code-green">"Full-Stack Developer"</span>,
            </div>
            <div className="code-indent">
              <span className="code-blue">skills:</span> [
            </div>
            <div className="code-indent code-more">
              "React", "Python", "Flask",
            </div>
            <div className="code-indent code-more">
              "JavaScript", "MySQL"
            </div>
            <div className="code-indent">],</div>
            <div className="code-indent">
              <span className="code-blue">passion:</span> <span className="code-green">"Building solutions"</span>
            </div>
            <div>{"}"}</div>
          </div>

          <div className="code-footer">
            <Code2 size={16} />
            <span>Always building something new.</span>
          </div>

        </div>

        <div className="floating-card">
          <Sparkles size={17} />
          <div>
            <strong>Creative Developer</strong>
            <span>Turning ideas into reality</span>
          </div>
        </div>

        <div className="floating-icon">
          <Code2 size={25} />
        </div>

      </div>

      <a href="#about" className="scroll-indicator">
        <ArrowDown size={17} />
        SCROLL TO EXPLORE
      </a>

    </section>
  );
}

export default Hero;