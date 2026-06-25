import "./About.css";
import { motion } from "framer-motion";
import {
  FiCode,
  FiBriefcase,
  FiAward,
  FiBookOpen,
} from "react-icons/fi";

export default function About() {
  const stats = [
    {
      number: "20+",
      label: "Projects Completed",
    },
    {
      number: "2+",
      label: "Years Experience",
    },
    {
      number: "15+",
      label: "Happy Clients",
    },
    {
      number: "100%",
      label: "Dedication",
    },
  ];

  return (
    <section id="about" className="about">

      <div className="about-container">

        <motion.div
          className="about-left"
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <span className="section-tag">
            About Me
          </span>

          <h2>
            Crafting Digital Products
            With Purpose &
            Precision.
          </h2>

          <p>
            I am a passionate developer focused on
            building clean, scalable, and delightful
            digital experiences. My approach combines
            design thinking, modern technologies,
            and user-centered development.
          </p>

          <p>
            Whether it's developing web applications,
            creating intuitive user interfaces, or
            solving complex technical challenges,
            I enjoy transforming ideas into impactful
            digital products.
          </p>

          <div className="about-buttons">
            <button>
              Download Resume
            </button>
          </div>
        </motion.div>

        <motion.div
          className="about-right"
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >

            <div className="profile-card">

              <div className="profile-image">
                MT
              </div>

              <h3>Mayank Thakur</h3>

              <span>
                Frontend Developer
              </span>

            </div>

        </motion.div>

      </div>

      {/* STATS */}

      <div className="stats-grid">

        {stats.map((stat, index) => (

          <motion.div
            key={index}
            className="stat-card"
            initial={{
              opacity: 0,
              y: 40,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: index * 0.1,
            }}
            viewport={{ once: true }}
          >
            <h3>{stat.number}</h3>
            <p>{stat.label}</p>
          </motion.div>

        ))}

      </div>

      {/* HIGHLIGHTS */}

      <div className="highlights-grid">

        <motion.div
          className="highlight-card"
          whileHover={{
            y: -8,
          }}
        >
          <FiCode />

          <h3>Development</h3>

          <p>
            Building modern,
            responsive applications
            with cutting-edge technologies.
          </p>
        </motion.div>

        <motion.div
          className="highlight-card"
          whileHover={{
            y: -8,
          }}
        >
          <FiBriefcase />

          <h3>Professional Work</h3>

          <p>
            Delivering scalable
            and maintainable solutions
            for real-world needs.
          </p>
        </motion.div>

        <motion.div
          className="highlight-card"
          whileHover={{
            y: -8,
          }}
        >
          <FiAward />

          <h3>Achievements</h3>

          <p>
            Continuously improving
            skills and contributing
            to impactful projects.
          </p>
        </motion.div>

        <motion.div
          className="highlight-card"
          whileHover={{
            y: -8,
          }}
        >
          <FiBookOpen />

          <h3>Learning</h3>

          <p>
            Staying updated with
            emerging technologies
            and best practices.
          </p>
        </motion.div>

      </div>

    </section>
  );
}