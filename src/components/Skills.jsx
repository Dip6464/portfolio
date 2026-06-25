function Skills() {
  const skills = [
    "C",
    "C++",
    "Java",
    "Python",
    "React",
    "NodeJS"
  ];

  return (
    <section className="section" id="skills">
      <h2 className="section-title">Tech Stack</h2>

      <div className="skills-grid">
        {skills.map((skill, i) => (
          <div className="skill-card" key={i}>
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;