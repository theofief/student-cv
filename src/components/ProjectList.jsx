import ProjectCard from './ProjectCard'

export default function ProjectList({ projects }) {
  return (
    <section className="project-list">
      <h2>Projets</h2>
      <div>
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            name={project.name}
            mainTechnology={project.mainTechnology}
            description={project.description}
          />
        ))}
      </div>
    </section>
  )
}
