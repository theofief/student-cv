export default function SkillLevel({ level }) {
  const stars =
    level === 'advanced'
      ? '★ ★ ★'
      : level === 'intermediate'
      ? '★ ★'
      : level === 'beginner'
      ? '★'
      : '–'

  const label =
    level === 'advanced'
      ? 'advanced'
      : level === 'intermediate'
      ? 'intermediate'
      : level === 'beginner'
      ? 'beginner'
      : 'unknown'

  return (
    <span
      className="skill-level"
      aria-label={label === 'unknown' ? 'niveau non précisé' : `niveau ${label}`}>
      &nbsp;{stars}
    </span>
  )
}
