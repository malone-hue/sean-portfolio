import { useState } from "react";
import { Mail, ArrowUpRight, Send } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState("idle");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");

    try {
      const response = await fetch("https://formspree.io/f/meagndnd", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus("success");
        setFormData({
          name: "",
          email: "",
          subject: "",
          message: "",
        });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className="contact-section" id="contact">
      <div className="section-container">
        <div className="section-heading">
          <span className="section-label">06 — GET IN TOUCH</span>

          <h2>
            Let's Build Something <span className="gradient-text">Great.</span>
          </h2>

          <p>
            Have a project in mind? I'm always interested in discussing
            new opportunities and helping businesses build better digital experiences.
          </p>
        </div>

        <div className="contact-wrapper">
          <div className="contact-info">
            <h3>Let's talk about your project.</h3>

            <p>
              Whether you need a business website, a web application,
              or a custom digital solution, let's discuss how I can help.
            </p>

            <a href="mailto:seangumo45@gmail.com" className="contact-email">
              <Mail size={20} />
              seangumo45@gmail.com
              <ArrowUpRight size={18} />
            </a>

            <div className="contact-socials">
              <a
                href="https://github.com/malone-hue"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
              >
                <FaGithub size={21} />
              </a>

              <a
                href="https://www.linkedin.com/in/sean-gumo-0576bb381/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
              >
                <FaLinkedin size={21} />
              </a>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Your Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                required
              />
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="form-group">
              <label>Subject</label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="What is your project about?"
                required
              />
            </div>

            <div className="form-group">
              <label>Message</label>
              <textarea
                name="message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me about your project..."
                required
              />
            </div>

            <button
              type="submit"
              className="contact-submit"
              disabled={status === "sending"}
            >
              {status === "sending" ? "Sending..." : "Send Message"}
              <Send size={17} />
            </button>

            {status === "success" && (
              <p className="form-success">
                Your message has been sent successfully. Thank you!
              </p>
            )}

            {status === "error" && (
              <p className="form-error">
                Something went wrong. Please try again.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;