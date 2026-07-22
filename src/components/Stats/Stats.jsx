import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import "./Stats.css";

const stats = [
  { value: 3, suffix: "", label: "Projects Built" },
  { value: 6, suffix: "", label: "Core Technologies" },
  { value: 1, suffix: "", label: "State-Level Award" },
];

function Counter({ value, suffix }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let frame = 0;
    const totalFrames = 40;
    const step = () => {
      frame++;
      const progress = Math.min(frame / totalFrames, 1);
      setCount(Math.round(progress * value));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, value]);

  return (
    <span ref={ref} className="stat-value">
      {count}
      {suffix}
    </span>
  );
}

function Stats() {
  return (
    <section className="stats section">
      <div className="stats-grid">
        {stats.map((s, i) => (
          <motion.div
            className="stat-card"
            key={i}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.12 }}
          >
            <Counter value={s.value} suffix={s.suffix} />
            <span className="stat-label">{s.label}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Stats;
