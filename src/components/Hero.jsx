import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-left">
        <div className="hero-badge">
         Welcome to my portfolio;
        </div>

        <h1>
          Hi, I'm <br />
          <span>Dipesh Pawar</span>
        </h1>

        <h3>COMPUTER ENGINEERING STUDENT</h3>

        <p>
          Passionate about web development, AI projects, and building beautiful,
          responsive, and user-friendly interfaces that solve real-world problems.
        </p>

        <div className="hero-buttons">
          <button className="primary-btn">Let's Connect</button>
          <button className="secondary-btn">View Projects</button>
        </div>

        <div className="social-icons">
          <FaGithub />
          <FaLinkedin />
          <FaInstagram />
          <HiOutlineMail />
        </div>
      </div>

      <div className="hero-right">
        <div className="hexagon">
          <div className="hex-inner">
            DIPESH
            <br />
          
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;