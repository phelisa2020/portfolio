import "./App.css";

const projects = [
  {
    name: "To-Do List App",
    desc: "To-do list built with React as a progressive web app (PWA). Add items and tick them off.",
    tech: ["React", "PWA", "Storybook"],
    live: "https://to-do-app-pwa.netlify.app",
    code: "https://github.com/phelisa2020/todo-list",
  },
  {
    name: "Weather App",
    desc: "Weather dashboard built with React that shows weather data from the Open-Meteo API.",
    tech: ["React", "JavaScript", "API integration"],
    live: "https://aquamarine-tanuki-6377ad.netlify.app",
    code: "https://github.com/phelisa2020/weather-app",
  },
  {
    name: "Job Application Tracker",
    desc: "React app to track job applications by company, role, status and date, with status filters and notes.",
    tech: ["React", "Vite", "JavaScript"],
    live: "https://phelisa-job-tracker.netlify.app",
    code: "https://github.com/phelisa2020/job-tracker",
  },
  {
    name: "Tutoring Booking & Student Management System",
    desc: "System for booking tutoring sessions and managing students.",
    tech: ["PHP", "MySQL"],
    code: "https://github.com/phelisa2020/tutoring-booking-system",
  },
];

const skills = [
  "JavaScript", "React", "HTML & CSS", "PHP", "MySQL", "Git & GitHub",
  "AWS Cloud Practitioner", "Technical support",
];

export default function App() {
  return (
    <>
      <header className="nav">
        <strong>Phelisa Gqwetha</strong>
        <nav>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section className="hero">
          <img className="photo" src="/profile.jpg" alt="Phelisa Gqwetha" />
          <h1>Phelisa Gqwetha</h1>
          <p>Software developer based in Cape Town, South Africa.</p>
          <a className="btn" href="#projects">View my projects</a>
        </section>

        <section id="about">
          <h2>About</h2>
          <p>
            I am a software developer with experience in full stack and React front-end
            development. I hold the AWS Cloud Practitioner certification and spent several
            years in technical support across phone, chat and email.
          </p>
        </section>

        <section id="skills">
          <h2>Skills</h2>
          <ul className="tags">
            {skills.map((s) => <li key={s}>{s}</li>)}
          </ul>
        </section>

        <section id="projects">
          <h2>Projects</h2>
          <div className="grid">
            {projects.map((p) => (
              <article className="card" key={p.name}>
                <h3>{p.name}</h3>
                <p>{p.desc}</p>
                <ul className="tags small">
                  {p.tech.map((t) => <li key={t}>{t}</li>)}
                </ul>
                <div className="links">
                  {p.live && <a href={p.live} target="_blank" rel="noreferrer">Live demo</a>}
                  <a href={p.code} target="_blank" rel="noreferrer">GitHub</a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="contact">
          <h2>Contact</h2>
          <p>
            Email: <a href="mailto:phelisagqwetha@gmail.com">phelisagqwetha@gmail.com</a><br />
            GitHub: <a href="https://github.com/phelisa2020" target="_blank" rel="noreferrer">github.com/phelisa2020</a>
          </p>
        </section>
      </main>

      <footer>© {new Date().getFullYear()} Phelisa Gqwetha</footer>
    </>
  );
}
