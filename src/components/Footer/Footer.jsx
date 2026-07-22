import "./Footer.css";
import { FaGithub } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-inner">
        <a href="#home" className="footer-logo">
          &lt;<span>DP</span>/&gt;
        </a>

        <div className="footer-socials">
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
      </div>

      <p className="footer-copy">
        &copy; {year} Dipesh Suresh Pawar. Built with React.
      </p>
    </footer>
  );
}

export default Footer;
