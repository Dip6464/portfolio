import "./Projects.css";
import { motion } from "framer-motion";
import { HiOutlineExternalLink } from "react-icons/hi";

const projects = [
  {
    index: "01",
    title: "PlacementAI",
    description:
      "AI powered placement preparation platform with resume analysis and mock interviews.",
    tags: ["React", "Node.js", "AI Integration"],
    link: "https://placement-ai-alpha.vercel.app/",
  },
  {
    index: "02",
    title: "E-commerce Website",
    description:
      "Full-stack shopping platform with cart, authentication and payment system.",
    tags: ["React", "Node.js", "Payments"],
    link: "https://elitemart64.vercel.app/",
  },
  {
    index: "03",
    title: "Portfolio Website",
    description:
      "Personal developer portfolio built using React with modern UI and animations.",
    tags: ["React", "Framer Motion"],
    link: "#home",
    self: true,
  },
];

function Projects() {
  return (
    <section id="projects" className="projects section">
      <p className="eyebrow">projects</p>
      <h2 className="section-title">Things I've built</h2>
      <p className="section-sub">
        A few projects that show how I turn ideas into working products.
      </p>

      <div className="projects-list">
        {projects.map((p, i) => (
          <motion.div
            className="project-card"
            key={p.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            <span className="project-index">{p.index}</span>

            <div className="project-body">
              <h3>{p.title}</h3>
              <p>{p.description}</p>

              <div className="project-tags">
                {p.tags.map((t) => (
                  <span className="tag" key={t}>
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <a
              href={p.link}
              target={p.self ? "_self" : "_blank"}
              rel="noreferrer"
              className="project-link"
            >
              {p.self ? "You're here" : "Visit site"}
              <HiOutlineExternalLink />
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
