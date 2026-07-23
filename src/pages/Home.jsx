import Reveal from '../components/Reveal';

function Home() {
  return (
    <div className="container">

      {/* Profile Photo + Intro */}
      <Reveal>
        <section className="intro-section">
          <img src="/headshot.jpg" alt="Profile" className="profile-photo" />
          <div>
            <h1>Hi! I'm Josh.</h1>
            <p>I'm an undergraduate student at the University of Florida, deeply interested in machine learning / research.</p>
          </div>
        </section>
      </Reveal>

      {/* About Me */}
      <Reveal delay={0.1}>
        <section className="about-me">
          <h2>About Me</h2>
          <p>
            I am a second-year Computer Science and Mathematics student with a strong
            interest in machine learning and an even greater passion for teaching.
            My goal is to become a professor, combining research with innovative,
            student-centered instruction.
          </p>

          <p>
            Currently, I work as a tutor and content creator at <strong>Study Edge</strong>,
            where I have produced hundreds of video lessons for Physics I and II at UF.
            These videos have received thousands of views and helped students master
            challenging material.
          </p>

          <p>
            My commitment to education began early. At just 16, I became a teaching
            assistant at Indian River State College, where I completed over 1,000
            tutoring hours and developed new teaching strategies as part of the STEM
            Pioneer program. Through this program, I created a 31-video, 15-hour
            Calculus II lecture series to fill a gap in resources—a project that
            continues to support learners today.
          </p>

          <p>
            Alongside teaching, I've pursued my own education with equal passion.
            By 18, I had earned over 100 college credits with a 4.0 GPA, was accepted
            into the UF Honors Program, and joined the combined degree track,
            already taking master's-level courses. These experiences highlight my
            commitment to a future in academia, where I can continue growing as both
            a student and a teacher.
          </p>
        </section>
      </Reveal>

      {/* Contact me */}
      <Reveal delay={0.15}>
        <section>
          <h2>Contact Me</h2>
          <form action="https://formspree.io/f/xrbqqvdb" method="POST" className="contact-form">
            <div className="form-field">
              <label htmlFor="name">Your Name</label>
              <input type="text" name="name" id="name" required />
            </div>

            <div className="form-field">
              <label htmlFor="email">Your Email</label>
              <input type="email" name="email" id="email" required />
            </div>

            <div className="form-field">
              <label htmlFor="message">Your Message</label>
              <textarea name="message" id="message" rows="5" required />
            </div>

            <button type="submit" className="form-submit-btn">Send</button>
          </form>
        </section>
      </Reveal>

    </div>
  );
}

export default Home;
