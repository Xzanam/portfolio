import { projects } from '../constants/index.js';
import ProjectCard from '../components/ProjectCard.jsx';

const Projects = () => {
  return (
    <section className="c-space my-20" id="projects">
      <p className="head-text">Featured Projects</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.id}
            index={index}
            title={project.title}
            subtitle={project.subtitle}
            technologies={project.technologies}
            details={project.details}
            github={project.github}
            deployment={project.deployment}
          />
        ))}
      </div>
    </section>
  );
};

export default Projects;
