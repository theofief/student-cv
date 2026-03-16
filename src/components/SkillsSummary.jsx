import React from 'react'

export default function SkillsSummary({ skills }) {
  const total = Array.isArray(skills) ? skills.length : 0
  const advancedCount = Array.isArray(skills)
    ? skills.filter((skill) => skill.level === 'advanced').length
    : 0

  return (
    <section className="skills-summary">
      <h2>Résumé des compétences</h2>
      <p>Nombre total de compétences : {total}</p>
      <p>Nombre de compétences avancées : {advancedCount}</p>
    </section>
  )
}
