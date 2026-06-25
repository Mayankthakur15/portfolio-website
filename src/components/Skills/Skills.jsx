import "./Skills.css";
import { motion } from "framer-motion";

import {
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaGitAlt,
  FaGithub,
  FaFigma,
  FaNodeJs,
} from "react-icons/fa";

import {
  SiTailwindcss,
  SiMongodb,
  SiSupabase,
  SiVite,
} from "react-icons/si";

export default function Skills() {
  const categories = [
    {
      title: "Frontend",
      skills: [
        { name: "React", icon: <FaReact /> },
        { name: "JavaScript", icon: <FaJs /> },
        { name: "HTML5", icon: <FaHtml5 /> },
        { name: "CSS3", icon: <FaCss3Alt /> },
        { name: "Tailwind", icon: <SiTailwindcss /> },
        { name: "Vite", icon: <SiVite /> },
      ],
    },
    {
      title: "Backend",
      skills: [
        { name: "Node.js", icon: <FaNodeJs /> },
        { name: "MongoDB", icon: <SiMongodb /> },
        { name: "Supabase", icon: <SiSupabase /> },
      ],
    },
    {
      title: "Tools",
      skills: [
        { name: "Git", icon: <FaGitAlt /> },
        { name: "GitHub", icon: <FaGithub /> },
        { name: "Figma", icon: <FaFigma /> },
      ],
    },
  ];

  return (
    <section id="skills" className="skills">

      <motion.div
        className="skills-header"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <span className="section-tag">
          My Skills
        </span>

        <h2>
          Technologies I Use
          To Build Modern Products
        </h2>

        <p>
          A collection of technologies, tools,
          and frameworks I use to design,
          develop, and deploy modern web
          applications.
        </p>
      </motion.div>

      <div className="skills-container">

        {categories.map((category, index) => (

          <motion.div
            key={index}
            className="skill-category"
            initial={{
              opacity: 0,
              y: 40,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: index * 0.2,
            }}
            viewport={{ once: true }}
          >

            <h3>{category.title}</h3>

            <div className="skills-grid">

              {category.skills.map(
                (skill, skillIndex) => (
                  <motion.div
                    key={skillIndex}
                    className="skill-card"
                    whileHover={{
                      y: -10,
                      scale: 1.04,
                    }}
                  >
                    <div className="skill-icon">
                      {skill.icon}
                    </div>

                    <span>
                      {skill.name}
                    </span>
                  </motion.div>
                )
              )}

            </div>

          </motion.div>

        ))}

      </div>

    </section>
  );
}