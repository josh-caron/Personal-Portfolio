import Reveal from '../components/Reveal';

function Education() {
  return (
    <div className="container">
      <h1>Education Background</h1>
      <Reveal>
        <section className="education-intro">
          <p>I took my first college course at 14, dual-enrolling at Indian River State College in Fort Pierce, Florida. <br />
            At 15, I completed Calculus I/II with top marks, inspiring me to pursue an engineering track for my associate degree. <br />
            At 17, I graduated high school early and accepted admission to the University of Florida Honors Program to continue working toward my bachelor's degree in Computer Science. <br />
            At 18, I enrolled in my first graduate class thorugh acceptance in UF's BS/MS combined degree program. </p>
        </section>
      </Reveal>

      {/* Degree info */}
      <Reveal delay={0.05}>
        <div>
          <h2>University of Florida</h2>
          <p>Bachelor of Science in Computer Science and Mathematics <br />
            June 2024 - May 2027</p>

          {/* Relevant Coursework Table */}
          <section>
            <h3>Selected Coursework</h3>
            <table className="coursework-table">
              <thead>
                <tr>
                  <th>Course Code</th>
                  <th>Course Title</th>
                  <th>Grade</th>
                  <th>Semester</th>
                  <th>Summary</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>CAP6610</td>
                  <td>Machine Learning</td>
                  <td>IP</td>
                  <td>Spring 2026</td>
                  <td>Graduate level machine learning: probabilistic models and algorithms that let computers learn from data</td>
                </tr>
                <tr>
                  <td>COP4533</td>
                  <td>Algorithm Abstraction & Design</td>
                  <td>IP</td>
                  <td>Spring 2026</td>
                  <td>Advanced algorithms: paradigms, complexity, and limits of computation</td>
                </tr>
                <tr>
                  <td>MAP4102</td>
                  <td>Probability Theory & Stochastic Processes</td>
                  <td>IP</td>
                  <td>Spring 2026</td>
                  <td>Mathematical foundations of probability; random processes</td>
                </tr>
                <tr>
                  <td>CDA3101</td>
                  <td>Computer Organization</td>
                  <td>IP</td>
                  <td>Spring 2026</td>
                  <td>Computers at the hardware and assembly level</td>
                </tr>
                <tr>
                  <td>COT5615</td>
                  <td>Math for Intelligent Systems</td>
                  <td>A</td>
                  <td>Fall 2025</td>
                  <td>Mathematical foundations of intelligent systems, including linear algebra, probability, and optimization</td>
                </tr>
                <tr>
                  <td>CIS4301</td>
                  <td>Information and Database Systems I</td>
                  <td>A</td>
                  <td>Fall 2025</td>
                  <td>Principles of SQL programming and database design</td>
                </tr>
                <tr>
                  <td>MAS4115</td>
                  <td>Linear Algebra for Data Science</td>
                  <td>A</td>
                  <td>Fall 2025</td>
                  <td>Linear algebra applications in machine learning and data science</td>
                </tr>
                <tr>
                  <td>CEN3031</td>
                  <td>Introduction to Software Engineering</td>
                  <td>A</td>
                  <td>Fall 2025</td>
                  <td>Software development lifecycle, testing, and project management</td>
                </tr>
                <tr>
                  <td>COP3530</td>
                  <td>Data Structures and Algorithms</td>
                  <td>A</td>
                  <td>Summer 2025</td>
                  <td>Study of fundamental data structures and algorithm analysis</td>
                </tr>
                <tr>
                  <td>MAS3114</td>
                  <td>Computational Linear Algebra</td>
                  <td>A</td>
                  <td>Summer 2025</td>
                  <td>Numerical methods for solving linear algebra problems with Matlab</td>
                </tr>
                <tr>
                  <td>COP3503C</td>
                  <td>Programming Fundamentals II (C++)</td>
                  <td>A</td>
                  <td>Spring 2025</td>
                  <td>Object-oriented programming, data structures, memory management</td>
                </tr>
                <tr>
                  <td>COT3100</td>
                  <td>Applications of Discrete Structures</td>
                  <td>A</td>
                  <td>Spring 2025</td>
                  <td>Applications of logic, combinatorics, graphs, and discrete math in CS</td>
                </tr>
                <tr>
                  <td>MHF3202</td>
                  <td>Sets and Logic</td>
                  <td>A</td>
                  <td>Spring 2025</td>
                  <td>Intro to formal logic, set theory, proofs, and discrete mathematics</td>
                </tr>
                <tr>
                  <td>COP3502C</td>
                  <td>Programming Fundamentals I (Python)</td>
                  <td>A</td>
                  <td>Fall 2024</td>
                  <td>Intro to programming, algorithms, data structures in Python</td>
                </tr>
                <tr>
                  <td>STA4321</td>
                  <td>Introduction to Probability</td>
                  <td>A</td>
                  <td>Fall 2024</td>
                  <td>Probability theory: random variables, distributions, expected values</td>
                </tr>
                <tr>
                  <td>STA3032</td>
                  <td>Engineering Statistics</td>
                  <td>A</td>
                  <td>Summer 2024</td>
                  <td>Probability, statistical analysis, hypothesis testing, regression, ANOVA</td>
                </tr>
              </tbody>
            </table>
          </section>
        </div>
      </Reveal>

      {/* Degree info */}
      <Reveal delay={0.1}>
        <div>
          <h2>Indian River State College</h2>
          <p>Associate in Arts <br />
            January 2022 - May 2024</p>

          {/* Relevant Coursework Table */}
          <section>
            <h3>Selected Coursework</h3>
            <table className="coursework-table">
              <thead>
                <tr>
                  <th>Course Code</th>
                  <th>Course Title</th>
                  <th>Grade</th>
                  <th>Semester</th>
                  <th>Summary</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>PHY2049</td>
                  <td>Physics With Calculus II</td>
                  <td>A</td>
                  <td>Spring 2024</td>
                  <td>Electricity, magnetism, circuits, optics</td>
                </tr>
                <tr>
                  <td>PHY2048</td>
                  <td>Physics With Calculus I</td>
                  <td>A</td>
                  <td>Fall 2023</td>
                  <td>Mechanics: kinematics, Newton's laws, energy, momentum, rotation</td>
                </tr>
                <tr>
                  <td>MAP2302</td>
                  <td>Differential Equations</td>
                  <td>A</td>
                  <td>Summer 2023</td>
                  <td>First order and higher order differential equations and applications</td>
                </tr>
                <tr>
                  <td>MAC2313</td>
                  <td>Calculus III w/ Analytic Geometry</td>
                  <td>A</td>
                  <td>Spring 2023</td>
                  <td>Multivariable calculus: partial derivatives, multiple integrals, vectors</td>
                </tr>
                <tr>
                  <td>MAC2312</td>
                  <td>Calculus II w/ Analytic Geometry</td>
                  <td>A</td>
                  <td>Fall 2022</td>
                  <td>Advanced integration and applications, polar/parametric, sequences/series</td>
                </tr>
                <tr>
                  <td>MAC2311</td>
                  <td>Calculus I w/ Analytic Geometry</td>
                  <td>A</td>
                  <td>Summer 2022</td>
                  <td>Limits, differentiation, derivative applications, basic integration</td>
                </tr>
              </tbody>
            </table>
          </section>
        </div>
      </Reveal>

    </div>
  );
}

export default Education;
