import "./Achievement.css";
import { motion } from "framer-motion";
import { FaTrophy } from "react-icons/fa";

function Achievement() {
  return (
    <section id="achievement" className="achievement section">
      <p className="eyebrow">achievement</p>
      <h2 className="section-title">Recognition</h2>

      <motion.div
        className="achievement-card"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="achievement-icon">
          <FaTrophy />
        </div>

        <div className="achievement-text">
          <h3>District Level Winner</h3>
          <p>Maharashtra State Innovation Competition</p>
        </div>
      </motion.div>
    </section>
  );
}

export default Achievement;
