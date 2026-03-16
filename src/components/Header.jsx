import reactLogo from '../assets/react.svg'
import viteLogo from '../assets/vite.svg'
import heroImg from '../assets/hero.png'

export default function Header() {
  return (
    <header className="dashboard-header">
    <div className="hero">
        <img src={heroImg} className="base" width="160" height="168" alt="Logo étudiant" />
        <img src={reactLogo} className="framework" alt="React logo" />
        <img src={viteLogo} className="vite" alt="Vite logo" />
    </div>
    <div className="header-text">
        <h1>Plateforme interne CVthèque - École Hexagone</h1>
        <p>
        Objectifs :
        </p>
        <ul>
        <li>Permettre aux étudiants de présenter leurs compétences ;</li>
        <li>Permettre au staff de consulter rapidement les profils ;</li>
        <li>Permettre à terme, de faciliter la recherche d’alternance.</li>
        </ul>
    </div>
    </header>
  )
}