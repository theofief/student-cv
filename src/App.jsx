import { useState, useMemo } from 'react'
import './App.css'
import Header from './components/Header'
import StudentProfile from './components/StudentProfile'
import SkillList from './components/SkillList'
import ProjectList from './components/ProjectList'
import SkillsSummary from './components/SkillsSummary'
import Footer from './components/Footer'

function App() {
  const [student] = useState({
    firstName: 'Chris',
    lastName: 'Chevalier',
    age: 33,
    title: 'Software Engineer',
    location: 'Paris',
    bio: 'I am a passionate software engineer with experience in building web applications using React and Vite. I enjoy learning new technologies and improving my skills.'
  })

  const [skills, setSkills] = useState([
    { id: 1, name: 'React', level: 'advanced' },
    { id: 2, name: 'JavaScript', level: 'advanced' },
    { id: 3, name: 'CSS', level: 'beginner' }
  ])

  const [projects] = useState([
    { id: 1, name: 'Portfolio', mainTechnology: 'React', description: 'A personal portfolio website built in course' },
    { id: 2, name: 'API REST', mainTechnology: 'Node.js', description: 'Secured backend API' }
  ])

  const [searchSkill, setSearchSkill] = useState('')
  const [newSkillName, setNewSkillName] = useState('')
  const [newSkillLevel, setNewSkillLevel] = useState('beginner')

  const filteredSkills = useMemo(() => {
    const q = searchSkill.trim().toLowerCase()
    if (!q) return skills
    return skills.filter((skill) =>
      `${skill.name} ${skill.level}`.toLowerCase().includes(q)
    )
  }, [searchSkill, skills])

  const addSkill = (event) => {
    event.preventDefault()
    const name = newSkillName.trim()
    if (name.length < 2) return

    const nextId = skills.length ? Math.max(...skills.map((s) => s.id)) + 1 : 1
    setSkills((prev) => [...prev, { id: nextId, name, level: newSkillLevel }])
    setNewSkillName('')
    setNewSkillLevel('beginner')
  }

  return (
    <main className="app-shell">
      <Header />
      <h1>Exemple pour l'étudiant {student.firstName} {student.lastName}</h1>

      <div className="tool-panels">
        <aside className="profile-column">
          <StudentProfile {...student} />
          <SkillsSummary skills={skills} />

          <section className="staff-notice">
            <h2>Vue Staff / Profils</h2>
            <p>
              L’accès centralisé permet aux référents de vérifier rapidement les niveaux avancé
              et les compétences recherché.es pour l’alternance.
            </p>
          </section>
        </aside>

        <section className="content-column">
          <article className="skill-controls">
            <h2>Recherche et ajout de compétences</h2>
            <form className="actions" onSubmit={addSkill}>
              <input
                placeholder="Filtrer les compétences..."
                value={searchSkill}
                onChange={(e) => setSearchSkill(e.target.value)}
              />
              <div className="inline-form">
                <input
                  value={newSkillName}
                  onChange={(e) => setNewSkillName(e.target.value)}
                  placeholder="Nouvelle compétence"
                  required
                />
                <select
                  value={newSkillLevel}
                  onChange={(e) => setNewSkillLevel(e.target.value)}>
                  <option value="beginner">beginner</option>
                  <option value="intermediate">intermediate</option>
                  <option value="advanced">advanced</option>
                </select>
                <button type="submit">Ajouter</button>
              </div>
            </form>
          </article>

          <SkillList skills={filteredSkills} />
          <ProjectList projects={projects} />
        </section>
      </div>
      <Footer />
    </main>
  )
}

export default App
