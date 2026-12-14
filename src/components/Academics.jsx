function Academics({ cgpa, semesters }) {
  return (
    <section id="academics">
      <h2>Academics (CGPA: {cgpa})</h2>
      {semesters.map((s) => (
        <span key={s.name}>{s.name}: {s.sgpa}</span>
      ))}
    </section>
  );
}
export default Academics;