import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import student from "./data/student";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Certifications from "./components/Certifications";
import About from "./components/About";
import Academics from "./components/Academics";
import Internship from "./components/Internship";

function App() {
      return (
    <div>
      <Navbar />
      <div className="layout">
        <div className="left">
          <Academics cgpa={student.cgpa} semesters={student.semesters} />
          <Skills skills={student.skills} />
          <Projects projects={student.projects} />
          <Certifications certifications={student.certifications} />
          <Internship internship={student.internship} />
        </div>
        <div className="right">
          <Hero student={student} />
          <About text={student.about} />
        </div>
      </div>
    </div>
  );
}

export default App;