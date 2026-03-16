export default function StudentProfile({ firstName, lastName, age, title, location, bio }) {
  return (
    <section className="student-profile">
      <h2>{firstName} {lastName}</h2>
      <p><strong>Âge :</strong> {age}</p>
      <p><strong>Titre :</strong> {title}</p>
      <p><strong>Localisation :</strong> {location}</p>
      <p><strong>Biographie :</strong> {bio}</p>
    </section>
  )
}
