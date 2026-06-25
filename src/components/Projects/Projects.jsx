import "./Projects.css";
import { motion } from "framer-motion";
import {
  FaGithub,
  FaExternalLinkAlt,
} from "react-icons/fa";

export default function Projects() {
  const projects = [
    {
      title: "E-Commerce Website",
      description:
        "A modern React-based e-commerce platform featuring product listings, authentication, cart functionality, responsive UI, and seamless user experience.",

      tech: [
        "React",
        "JavaScript",
        "CSS",
        "Supabase",
      ],

      image:
        "https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=1200",

      github: "#",
      demo: "#",

      featured: true,
    },

    {
      title: "Shark Tank Elite Website",
      description:
        "An event platform designed for startup competitions, registrations, event details, and participant engagement.",

      tech: [
        "React",
        "Framer Motion",
        "CSS",
      ],

      image:
        "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?w=1200",

      github: "#",
      demo: "#",
    },

    {
      title: "Product Manager",
      description:
        "CRUD application built using React and Supabase allowing users to create, update, delete, and manage products efficiently.",

      tech: [
        "React",
        "Supabase",
        "JavaScript",
      ],

      image:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200",

      github: "#",
      demo: "#",
    },

    {
      title: "Blog Website",
      description:
        "Responsive blogging platform featuring article cards, clean layouts, category sections, and optimized reading experience.",

      tech: [
        "React",
        "CSS",
        "JavaScript",
      ],

      image:
        "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=1200",

      github: "#",
      demo: "#",
    },

    {
      title: "Personal Portfolio",
      description:
        "Modern portfolio showcasing projects, experience, skills, and professional achievements with elegant animations.",

      tech: [
        "React",
        "Framer Motion",
        "CSS",
      ],

      image:
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200",

      github: "#",
      demo: "#",
    },
  ];

  return (
    <section id="projects" className="projects">

      <div className="projects-header">

        <span className="section-tag">
          Projects
        </span>

        <h2>
          Selected Work &
          Case Studies
        </h2>

        <p>
          A collection of projects that
          demonstrate my ability to design,
          build and deploy modern web
          applications.
        </p>

      </div>

      {/* FEATURED */}

      {projects
        .filter((p) => p.featured)
        .map((project, index) => (

          <motion.div
            key={index}
            className="featured-project"
            initial={{
              opacity: 0,
              y: 60,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{ once: true }}
          >

            <div className="featured-image">
              <img
                src={project.image}
                alt={project.title}
              />
            </div>

            <div className="featured-content">

              <span>
                Featured Project
              </span>

              <h3>
                {project.title}
              </h3>

              <p>
                {project.description}
              </p>

              <div className="tech-stack">
                {project.tech.map(
                  (tech, i) => (
                    <span key={i}>
                      {tech}
                    </span>
                  )
                )}
              </div>

              <div className="project-links">

                <a href={project.github}>
                  <FaGithub />
                  GitHub
                </a>

                <a href={project.demo}>
                  <FaExternalLinkAlt />
                  Live Demo
                </a>

              </div>

            </div>

          </motion.div>
        ))}

      {/* OTHER PROJECTS */}

      <div className="projects-grid">

        {projects
          .filter((p) => !p.featured)
          .map((project, index) => (

            <motion.div
              key={index}
              className="project-card"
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
              whileHover={{
                y: -10,
              }}
            >

              <img
                src={project.image}
                alt={project.title}
              />

              <div className="card-content">

                <h3>
                  {project.title}
                </h3>

                <p>
                  {project.description}
                </p>

                <div className="tech-stack">
                  {project.tech.map(
                    (tech, i) => (
                      <span key={i}>
                        {tech}
                      </span>
                    )
                  )}
                </div>

                <div className="project-links">

                  <a href={project.github}>
                    <FaGithub />
                  </a>

                  <a href={project.demo}>
                    <FaExternalLinkAlt />
                  </a>

                </div>

              </div>

            </motion.div>

          ))}
      </div>

    </section>
  );
}