function Projects({ projects }) {
  return (
    <section id="projects">
      <h2>Projects</h2>
      <div className="cards">
        {projects.map((project) => (
          <div className="card" key={project.title}>
            <h3>{project.title}</h3>
            <p>{project.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;