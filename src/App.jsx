
import './App.css'

function App() {
  return (
    <div className="portfolio">

      {/* NAVIGATION */}
      <nav className="navbar">
        <h2>princika<span>.</span></h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero" id="home">
        <div>
          <span className="hello">✦ HELLO, WORLD!</span>

          <h1>
            Creating little
            <br />
            things with
            <br />
            <span>big ideas.</span>
          </h1>

          <p>
            Hi! I'm Princika, a CSIT student and
            aspiring developer who loves technology,
            creativity and building things.
          </p>

          <a href="#projects" className="primary-btn">
            Explore my work ↗
          </a>
        </div>

        <div className="hero-art">
          <div className="profile-card">
            <div className="emoji">👩🏻‍💻</div>
            <h2>Dream.</h2>
            <h2>Design.</h2>
            <h2>Develop.</h2>
            <p>One line of code at a time ♡</p>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="about" id="about">
        <span>01 — ABOUT ME</span>
        <h2>A curious mind with a love for technology.</h2>
        <p>
          I'm pursuing my bachelor's degree in
          Computer Science and Information Technology.
          I enjoy learning and creating digital experiences.
        </p>
      </section>

      {/* SKILLS */}
      <section className="about skills" id="skills">
        <span>02 — MY SKILLS</span>
        <h2>Tools I'm learning and exploring.</h2>

        <div className="skill-list">
          <div>💻 HTML & CSS</div>
          <div>⚛️ React</div>
          <div>🟨 JavaScript</div>
          <div>🐍 C / C++</div>
          <div>🎨 UI Design</div>
          <div>🌐 Git & GitHub</div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="about projects" id="projects">
        <span>03 — MY PROJECTS</span>
        <h2>Things I've been building.</h2>

        <p className="project-intro">
          A few things I've created while learning
          and exploring development.
        </p>

        <div className="project-card">
          <div className="project-visual">
            <span>✦</span>
            <h2>NoteNest</h2>
            <p>Your thoughts, neatly organised.</p>
          </div>

          <div className="project-info">
            <span className="project-label">
              FEATURED PROJECT
            </span>

            <h3>NoteNest — Notes App</h3>

            <p>
              A simple and interactive notes application
              where users can create, edit, delete and
              search their notes.
            </p>

            <div className="tech-tags">
              <span>React</span>
              <span>Vite</span>
              <span>Tailwind CSS</span>
              <span>JavaScript</span>
            </div>

            <a
              href="https://github.com/princikapoudel/NoteNest"
              target="_blank"
              rel="noreferrer"
              className="github-link"
            >
              View on GitHub ↗
            </a>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="about contact" id="contact">
        <span>04 — GET IN TOUCH</span>

        <h2>Let's create something together.</h2>

        <p>
          I'm always excited to learn, connect with
          other developers and explore new opportunities.
        </p>

        <div className="contact-links">
          <a
            href="https://github.com/princikapoudel"
            target="_blank"
            rel="noreferrer"
          >
            GitHub ↗
          </a>

          <a href="mailto:princikapoudel738@gmail.com" className="email-link">
  Email me ↗
  <span className="email-tooltip">princikapoudel738@gmail.com</span>
</a>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        Made with curiosity & ♡ by Princika.
      </footer>

    </div>
  )
}

export default App
