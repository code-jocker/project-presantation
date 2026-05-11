import { motion } from 'framer-motion';
import ProjectCard from '../components/ProjectCard';

const projects = [
  {
    title: 'Mbabazi Closet',
    description: 'An e-commerce website for fashion and clothing.',
    liveDemoUrl: 'https://mbabazi-closet.onrender.com/',
    githubUrl: '#' // Replace with actual GitHub URL
  },
  {
    title: 'Task Manager Frontend',
    description: 'A frontend application for managing tasks with a clean UI.',
    liveDemoUrl: 'https://taskmanager-frontend-wbwa.onrender.com/',
    githubUrl: '#' // Replace with actual GitHub URL
  },
  {
    title: 'Shyaka Clever Prince',
    description: 'A portfolio website showcasing creative works.',
    liveDemoUrl: 'https://shyakacleverprince.netlify.app/',
    githubUrl: '#' // Replace with actual GitHub URL
  }
];

const Projects = () => {
  return (
    <motion.section
      className="projects"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <motion.div
        className="container"
        initial={{ x: -50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <motion.h2
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          My Project Showcase
        </motion.h2>
        <motion.div
          className="projects-grid"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
            >
              <ProjectCard
                title={project.title}
                description={project.description}
                liveDemoUrl={project.liveDemoUrl}
                githubUrl={project.githubUrl}
              />
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </motion.section>
  );
};

export default Projects;