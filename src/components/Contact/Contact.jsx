import "./Contact.css";
import { motion } from "framer-motion";
import {
  FiMail,
  FiMapPin,
  FiPhone,
} from "react-icons/fi";

import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
} from "react-icons/fa";

export default function Contact() {
  return (
    <section id="contact" className="contact">

      <div className="contact-header">

        <span className="section-tag">
          Contact
        </span>

        <h2>
          Let's Build
          Something Amazing
        </h2>

        <p>
          Have a project, internship opportunity,
          collaboration, or just want to connect?
          Feel free to reach out.
        </p>

      </div>

      <div className="contact-container">

        {/* LEFT */}

        <motion.div
          className="contact-info"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >

          <div className="info-card">
            <FiMail />
            <div>
              <h4>Email</h4>
              <p>thakurmayank@email.com</p>
            </div>
          </div>

          <div className="info-card">
            <FiPhone />
            <div>
              <h4>Phone</h4>
              <p>+91 9876543210</p>
            </div>
          </div>

          <div className="info-card">
            <FiMapPin />
            <div>
              <h4>Location</h4>
              <p>India</p>
            </div>
          </div>

          <div className="social-links">

            <a href="#">
              <FaGithub />
            </a>

            <a href="#">
              <FaLinkedin />
            </a>

            <a href="#">
              <FaInstagram />
            </a>

          </div>

        </motion.div>

        {/* RIGHT */}

        <motion.form
          className="contact-form"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >

          <input
            type="text"
            placeholder="Your Name"
          />

          <input
            type="email"
            placeholder="Your Email"
          />

          <input
            type="text"
            placeholder="Subject"
          />

          <textarea
            rows="6"
            placeholder="Your Message"
          />

          <button type="submit">
            Send Message
          </button>

        </motion.form>

      </div>

    </section>
  );
}