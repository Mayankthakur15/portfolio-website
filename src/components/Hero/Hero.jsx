import "./Hero.css";
import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaArrowDown,
} from "react-icons/fa";

export default function Hero() {
  return (
    <section className="hero">

      {/* Background Blobs */}
      <div className="hero-blur blur-1"></div>
      <div className="hero-blur blur-2"></div>

      <div className="hero-container">

        {/* LEFT SIDE */}
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >

          <motion.span
            className="hero-tag"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Available for Work
          </motion.span>

          <motion.h1
            className="hero-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Building Digital
            <br />
            Experiences That
            <br />
            Feel Effortless.
          </motion.h1>

          <motion.p
            className="hero-description"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            I'm a frontend developer passionate about crafting
            modern web experiences with clean design, smooth
            interactions, and exceptional user experiences.
          </motion.p>

          <motion.div
            className="hero-buttons"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            <a href="#projects" className="primary-btn">
              View Projects
            </a>

            <a href="#" className="secondary-btn">
              Download Resume
            </a>
          </motion.div>

          <motion.div
            className="hero-socials"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            <a href="#">
              <FaGithub />
            </a>

            <a href="#">
              <FaLinkedin />
            </a>

            <a href="#">
              <FaInstagram />
            </a>
          </motion.div>
        </motion.div>

        {/* RIGHT SIDE */}
        <motion.div
          className="hero-image-section"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >

          <div className="glass-card">

            <div className="profile-circle">
              <span>MT</span>
            </div>

            <h3>Mayank Thakur</h3>

            <p>Frontend Developer</p>

            <div className="card-stats">
              <div>
                <h4>20+</h4>
                <span>Projects</span>
              </div>

              <div>
                <h4>2+</h4>
                <span>Years</span>
              </div>

              <div>
                <h4>15+</h4>
                <span>Clients</span>
              </div>
            </div>

          </div>

        </motion.div>

      </div>

      {/* SCROLL INDICATOR */}

      <motion.div
        className="scroll-indicator"
        animate={{
          y: [0, 12, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 1.5,
        }}
      >
        <FaArrowDown />
      </motion.div>

    </section>
  );
}