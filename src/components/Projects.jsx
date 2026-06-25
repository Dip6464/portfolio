function Projects() {
  const projects = [
    {
      title: "PlacementAI",
      desc: "AI powered placement preparation platform with resume analysis and mock interviews."
    },
    {
      title: "E-commerce Website",
      desc: "Full-stack shopping platform with cart, authentication and payment system."
    },
    {
      title: "Portfolio Website",
      desc: "Personal developer portfolio built using React with modern UI and animations."
    }
  ];

  return (
    <section className="section" id="projects">
      <h2 className="section-title">Projects</h2>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <div className="project-number">0{index + 1}</div>
            <h3>{project.title}</h3>
            <p>{project.desc}</p>
            <button className="project-btn">View Project</button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;