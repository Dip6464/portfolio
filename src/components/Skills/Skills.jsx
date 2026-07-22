import "./Skills.css";
import { motion } from "framer-motion";

const skills = [
  { name: "C", category: "Language" },
  { name: "C++", category: "Language" },
  { name: "Java", category: "Language" },
  { name: "Python", category: "Language" },
  { name: "React", category: "Frontend" },
  { name: "Node.js", category: "Runtime" },
];

function Skills() {
  return (
    <section id="skills" className="skills section">
      <p className="eyebrow">skills</p>
      <h2 className="section-title">What I work with</h2>
      <p className="section-sub">
        Languages and tools I use to design, build and ship web applications
        end to end.
      </p>

      <div className="skills-grid">
        {skills.map((s, i) => (
          <motion.div
            className="skill-card"
            key={s.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.06 }}
          >
            <span className="skill-index">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="skill-name">{s.name}</span>
            <span className="skill-category">{s.category}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
