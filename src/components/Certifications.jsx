function Certifications({ certifications }) {
  return (
    <section id="certifications">
      <h2>Certifications</h2>
      {certifications.map((item) => (
        <p key={item}>{item}</p>
      ))}
    </section>
  );
}

export default Certifications;