import SkillItem from './SkillItem'

export default function SkillList({ skills }) {
  const hasSkills = Array.isArray(skills) && skills.length > 0

  return (
    <section className="skill-list">
      <h2>Compétences</h2>
      {hasSkills ? (
        <ul>
          {skills.map((skill) => (
            <SkillItem key={skill.id} name={skill.name} level={skill.level} />
          ))}
        </ul>
      ) : (
        <p>Aucune compétence renseignée.</p>
      )}
    </section>
  )
}
