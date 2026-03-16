export default function ProjectCard({ name, mainTechnology, description }) {
  return (
    <article className="project-card">
      <h3>{name}</h3>
      <p><strong>Technologie principale :</strong> {mainTechnology}</p>
      <p><strong>Description :</strong> {description}</p>
    </article>
  )
}
