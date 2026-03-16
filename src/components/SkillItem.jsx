import SkillLevel from './SkillLevel'

export default function SkillItem({ name, level }) {
  const levelText =
    level === 'advanced'
      ? 'advanced'
      : level === 'intermediate'
      ? 'intermediate'
      : level === 'beginner'
      ? 'beginner'
      : 'unknown'

  return (
    <li className="skill-item">
      <strong>{name}</strong> ({
        levelText === 'unknown' ? 'niveau non précisé' : `pour ${levelText}`
      })
      <SkillLevel level={level} />
    </li>
  )
}
