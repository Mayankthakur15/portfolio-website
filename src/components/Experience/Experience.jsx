import "./Experience.css";
import { motion } from "framer-motion";
import {
  FiBriefcase,
  FiBookOpen,
  FiAward,
  FiMic,
} from "react-icons/fi";

export default function Experience() {
  const timeline = [
    {
      icon: <FiBriefcase />,
      type: "Internship",
      title: "Frontend Developer Intern",
      organization: "Elite Forums",
      period: "2026 - Present",
      description:
        "Developing modern React applications, building responsive user interfaces, implementing animations, and working on real-world client projects.",
    },

    {
      icon: <FiBookOpen />,
      type: "Education",
      title: "Computer Engineering",
      organization: "Vidyavardhini's Bhausaheb Vartak Polytechnic",
      period: "2023 - 2027",
      description:
        "Focused on web development, programming fundamentals, software engineering, databases, and modern frontend technologies.",
    },

    {
      icon: <FiAward />,
      type: "Certification",
      title: "Web Development & React",
      organization: "Professional Learning",
      period: "2025 - 2026",
      description:
        "Completed multiple projects involving React, JavaScript, UI/UX principles, responsive design, and backend integration.",
    },

    {
      icon: <FiMic />,
      type: "Content Creation",
      title: "Digital Content Creator",
      organization: "Personal Brand",
      period: "2025 - Present",
      description:
        "Creating educational and creative digital content, exploring branding, design thinking, and audience engagement.",
    },
  ];

  return (
    <section id="experience" className="experience">

      <div className="experience-header">

        <span className="section-tag">
          Journey
        </span>

        <h2>
          Experience &
          Education
        </h2>

        <p>
          My professional journey, academic background,
          and experiences that shaped my development
          as a creator and developer.
        </p>

      </div>

      <div className="timeline">

        {timeline.map((item, index) => (

          <motion.div
            key={index}
            className="timeline-item"
            initial={{
              opacity: 0,
              x: index % 2 === 0 ? -60 : 60,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 0.7,
            }}
            viewport={{ once: true }}
          >

            <div className="timeline-icon">
              {item.icon}
            </div>

            <div className="timeline-content">

              <span className="timeline-type">
                {item.type}
              </span>

              <h3>{item.title}</h3>

              <h4>
                {item.organization}
              </h4>

              <small>
                {item.period}
              </small>

              <p>
                {item.description}
              </p>

            </div>

          </motion.div>

        ))}

      </div>

    </section>
  );
}