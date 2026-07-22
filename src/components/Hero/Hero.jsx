import { useEffect, useState } from "react";
import "./Hero.css";
import { motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";

const sequence = [
  { type: "cmd", text: "whoami" },
  { type: "out", text: "Dipesh Suresh Pawar" },
  { type: "cmd", text: "role --current" },
  { type: "out", text: "Full Stack Developer" },
  { type: "cmd", text: "status" },
  { type: "out", text: "Open to new opportunities" },
];

function Hero() {
  const [lines, setLines] = useState([]);
  const [current, setCurrent] = useState("");
  const [lineIdx, setLineIdx] = useState(0);

  useEffect(() => {
    if (lineIdx >= sequence.length) return;
    const target = sequence[lineIdx].text;

    if (current.length < target.length) {
      const t = setTimeout(() => {
        setCurrent(target.slice(0, current.length + 1));
      }, 32);
      return () => clearTimeout(t);
    }

    const t = setTimeout(() => {
      setLines((prev) => [...prev, sequence[lineIdx]]);
      setCurrent("");
      setLineIdx((i) => i + 1);
    }, 550);
    return () => clearTimeout(t);
  }, [current, lineIdx]);

  return (
    <section id="home" className="hero section">
      <div className="hero-inner">

        {/* Left: intro text */}
        <motion.div
          className="hero-text"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="eyebrow">introduction</p>

          <h1 className="hero-heading">
            Hi, I'm <span>Dipesh Suresh Pawar</span>
          </h1>

          <p className="hero-desc">
            A Computer Engineering student who turns ideas into fast,
            functional and visually appealing web applications &mdash; with a
            growing interest in artificial intelligence.
          </p>

          <div className="hero-cta">
            <a href="#projects" className="btn-primary">
              View Projects
            </a>
            <a href="#contact" className="btn-outline">
              Get In Touch
            </a>
          </div>

          <div className="hero-socials">
            <a
              href="https://github.com/Dip6464"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>
            <a href="mailto:dipeshpawarq2005@gmail.com" aria-label="Email">
              <HiOutlineMail />
            </a>
          </div>
        </motion.div>

        {/* Right: terminal signature element */}
        <motion.div
          className="terminal"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <div className="terminal-bar">
            <span className="dot red"></span>
            <span className="dot yellow"></span>
            <span className="dot green"></span>
            <span className="terminal-title">dipesh@portfolio: ~</span>
          </div>

          <div className="terminal-body">
            {lines.map((l, i) => (
              <div className={`term-line ${l.type}`} key={i}>
                {l.type === "cmd" && <span className="prompt">$</span>}
                <span>{l.text}</span>
              </div>
            ))}

            {lineIdx < sequence.length && (
              <div className={`term-line ${sequence[lineIdx].type}`}>
                {sequence[lineIdx].type === "cmd" && (
                  <span className="prompt">$</span>
                )}
                <span>{current}</span>
                <span className="caret"></span>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
