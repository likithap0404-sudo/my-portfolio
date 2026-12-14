import { useState, useEffect } from "react";

function Hero({ student }) {
  const [text, setText] = useState("");
  const role = "Learning Full Stack Development";

  useEffect(() => {
    if (text.length < role.length) {
      const timer = setTimeout(() => {
        setText(role.slice(0, text.length + 1));
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [text]);

  return (
    <section id="home">
      <div className="info">
        <h1>Hi, I'm {student.name}</h1>
        <h2>{text}|</h2>
        <p>{student.course} student</p>
        <p>{student.university}</p>
        <p>{student.email}</p>
      </div>
      <img src="/photo.jpeg" alt={student.name} />
    </section>
  );
}

export default Hero;