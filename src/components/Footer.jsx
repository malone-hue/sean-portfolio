import { ArrowUp, Heart } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-brand">
          <a href="#home" className="footer-logo">
            SEAN<span>.</span>
          </a>

          <p>
            Building digital experiences that matter.
          </p>
        </div>

        <div className="footer-socials">
          <a
            href="https://github.com/malone-hue"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
          >
            <FaGithub size={20} />
          </a>

          <a
            href="https://www.linkedin.com/in/sean-gumo-0576bb381/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
          >
            <FaLinkedin size={20} />
          </a>

          <a href="mailto:seangumo45@gmail.com" aria-label="Send Email">
            ✉
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © {currentYear} Sean Gumo. All rights reserved.
        </p>

        <p className="footer-credit">
          Made with <Heart size={14} /> by Sean
        </p>

        <a href="#home" className="back-to-top" aria-label="Back to top">
          <ArrowUp size={18} />
        </a>
      </div>
    </footer>
  );
}

export default Footer;