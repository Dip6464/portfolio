import "./Contact.css";
import { motion } from "framer-motion";
import { HiOutlineMail, HiOutlinePhone } from "react-icons/hi";
import { FaGithub } from "react-icons/fa";

const links = [
  {
    icon: <HiOutlineMail />,
    label: "Email",
    value: "dipeshpawarq2005@gmail.com",
    href: "mailto:dipeshpawarq2005@gmail.com",
  },
  {
    icon: <HiOutlinePhone />,
    label: "Phone",
    value: "+91 72767 68328",
    href: "tel:+917276768328",
  },
  {
    icon: <FaGithub />,
    label: "GitHub",
    value: "github.com/Dip6464",
    href: "https://github.com/Dip6464",
  },
];

function Contact() {
  return (
    <section id="contact" className="contact section">
      <p className="eyebrow">contact</p>
      <h2 className="section-title">Let's build something together</h2>
      <p className="section-sub">
        Open to internships, freelance work and full-time opportunities.
        Reach out through any of these.
      </p>

      <div className="contact-grid">
        {links.map((l, i) => (
          <motion.a
            href={l.href}
            target={l.label === "GitHub" ? "_blank" : "_self"}
            rel="noreferrer"
            className="contact-card"
            key={l.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: i * 0.1 }}
          >
            <div className="contact-icon">{l.icon}</div>
            <div>
              <span className="contact-label">{l.label}</span>
              <span className="contact-value">{l.value}</span>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}

export default Contact;
