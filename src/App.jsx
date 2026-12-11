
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
  <div className="hero-content">
    <p className="hero-tag">✦ Code meets creativity</p>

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

    <div className="hero-actions">
      <a href="#projects" className="primary-btn">
        Explore my work ↗
      </a>

      <a
        href="/resume.html"
        className="cv-button"
        target="_blank"
        rel="noopener noreferrer"
      >
        View My CV ↗
      </a>
    </div>
  </div>

  <div className="hero-art">
    <div className="art-orbit"></div>

    <div className="art-decoration decoration-one">✳</div>
    <div className="art-decoration decoration-two">✦</div>

    <div className="code-card">
      <div className="code-header">
        <div className="code-dots">
          <span></span>
          <span></span>
          <span></span>
        </div>
        <span>my-world.jsx</span>
      </div>

      <div className="code-content">
        <p><span>01</span> <b>const</b> me = {'{'}</p>
        <p><span>02</span> &nbsp; name: <i>'Princika'</i>,</p>
        <p><span>03</span> &nbsp; role: <i>'Developer'</i>,</p>
        <p><span>04</span> &nbsp; passion: <i>'Creating'</i></p>
        <p><span>05</span> {'}'}</p>
      </div>

      <div className="code-footer">
        <span>✦ Always learning</span>
        <span>♡</span>
      </div>
    </div>

    <div className="floating-label">
      <span>✦</span> Currently creating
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
