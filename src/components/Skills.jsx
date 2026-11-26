import {
  Code2,
  Monitor,
  Server,
  Database,
  Wrench
} from "lucide-react";

function Skills() {
  const skillGroups = [
    {
      title: "Frontend Development",
      icon: <Monitor size={24} />,
      skills: ["HTML", "CSS", "JavaScript", "React"]
    },
    {
      title: "Backend Development",
      icon: <Server size={24} />,
      skills: ["Python", "Flask", "REST APIs"]
    },
    {
      title: "Database Management",
      icon: <Database size={24} />,
      skills: ["MySQL", "Database Design", "SQL Queries"]
    },
    {
      title: "Development Tools",
      icon: <Wrench size={24} />,
      skills: ["Git", "GitHub", "VS Code"]
    }
  ];

  return (
    <section className="skills-section" id="skills">
      <div className="section-container">

        <div className="section-heading">
          <span className="section-label">04 — MY EXPERTISE</span>
          <h2>
            Technical <span className="gradient-text">Skills.</span>
          </h2>
          <p>
            Technologies and tools I use to build responsive
            websites and practical business applications.
          </p>
        </div>

        <div className="skills-grid">
          {skillGroups.map((group) => (
            <div className="skill-card" key={group.title}>
              <div className="skill-icon">
                {group.icon}
              </div>

              <h3>{group.title}</h3>

              <div className="skill-tags">
                {group.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Skills;