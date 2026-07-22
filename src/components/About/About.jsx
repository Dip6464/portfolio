import "./About.css";
import { motion } from "framer-motion";

function About() {
  return (
    <section id="about" className="about section">
      <motion.p
        className="eyebrow"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        about
      </motion.p>

      <div className="about-grid">
        <motion.div
          className="about-text"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">
            Hello! I'm <span>Dipesh Pawar</span>
          </h2>

          <p>
            A passionate Computer Engineering student with a strong interest
            in modern web development and artificial intelligence.
          </p>

          <p>
            I enjoy transforming ideas into real-world digital solutions by
            building responsive, user-friendly, and visually appealing web
            applications.
          </p>
        </motion.div>

        <motion.div
          className="about-highlight"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          <span className="quote-mark">&ldquo;</span>
          <p>
            Winning the District Level Maharashtra State Innovation
            Competition strengthened my confidence in innovation and
            problem&nbsp;solving.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

export default About;
