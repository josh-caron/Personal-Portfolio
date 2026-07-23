import Reveal from '../components/Reveal';

function Projects() {
  return (
    <div className="container">
      <h1>Projects & Skills</h1>

      {/* Projects Grid */}
      <Reveal>
        <section>
          <h2>Projects</h2>
          <div className="projects-grid">
            <Reveal delay={0.05}>
              <div className="project-card">
                <h3>Back on Track GNV</h3>
                <p><strong>Technologies:</strong> MongoDB, Express.js, React.js, Node.js</p>
                <p>A full-stack volunteer management web app for Back On Track Gainesville.</p>
                <a href="https://github.com/josh-caron/Back_On_Track_GNV" target="_blank" rel="noopener noreferrer">View GitHub Repo</a>
                <a href="https://back-on-track-gnv.vercel.app/" target="_blank" rel="noopener noreferrer">View Live Site</a>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="project-card">
                <h3>(This!) Portfolio Website</h3>
                <p><strong>Technologies:</strong> React.js, Vite, CSS</p>
                <p>Built a responsive portfolio to showcase my education, skills, and projects. Deployed on Vercel.</p>
                <a href="https://github.com/josh-caron/Personal-Portfolio.git" target="_blank" rel="noopener noreferrer">View GitHub Repo</a>
              </div>
            </Reveal>

            {/* Add more project cards here! */}
          </div>
        </section>
      </Reveal>

      {/* Skills */}
      <Reveal delay={0.1}>
        <section className="skills-section">
          <h2>Technical Skills</h2>

          <p><strong>Languages:</strong> Python, C++, Javascript, SQL</p>
          <p><strong>Frameworks:</strong> React, Node.js, Express.js</p>
          <p><strong>Libraries:</strong> NumPy, Matplotlib</p>
        </section>
      </Reveal>

    </div>
  );
}

export default Projects;
