function Internship({ internship }) {
  return (
    <section id="internship">
      <h2>Internship</h2>
      {internship.length === 0 ? (
        <p>Open to internship opportunities</p>
      ) : (
        internship.map((item) => <p key={item}>{item}</p>)
      )}
    </section>
  );
}
export default Internship;