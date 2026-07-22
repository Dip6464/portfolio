import "./Navbar.css";
import { FaGithub } from "react-icons/fa";
import { HiOutlineDownload } from "react-icons/hi";
import { motion } from "framer-motion";

function Navbar() {
  return (
    <motion.header
      className="navbar"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      {/* Logo */}
      <a href="#home" className="logo">
        &lt;<span>DP</span>/&gt;
      </a>

      {/* Navigation */}
      <nav className="nav-links">
        <a href="#home">home</a>
        <a href="#about">about</a>
        <a href="#skills">skills</a>
        <a href="#projects">projects</a>
        <a href="#achievement">achievement</a>
        <a href="#contact">contact</a>
      </nav>

      {/* Right Buttons */}
      <div className="nav-actions">
        <a
          href="https://github.com/Dip6464"
          target="_blank"
          rel="noreferrer"
          className="github-btn"
        >
          <FaGithub />
        </a>

        
      </div>
    </motion.header>
  );
}

export default Navbar;
