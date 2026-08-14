/* eslint-disable react/no-unescaped-entities */
export default function Home() {
  return (
    <main className="home">
      <section className="hero">
        <p className="eyebrow">SOFTWARE ENGINEERING STUDENT</p>

        <h1>
          Hi, I'm <span>Randy Ortega</span>.
        </h1>

        <p className="intro">
          I'm an undergraduate Software Engineer at Ensign College interested
          in software development, algorithms, and building useful applications.
        </p>

        <div className="buttons">
          <a href="/projects" className="primaryButton">
            View My Projects
          </a>

          <a href="mailto:rao@ensign.edu" className="secondaryButton">
            Contact Me
          </a>
        </div>
      </section>

      <section className="quickInfo">
        <div>
          <h2>What I Work With</h2>
          <p>
            JavaScript, React, Python, Java, HTML, Git, and Windows.
          </p>
        </div>

        <div>
          <h2>Currently</h2>
          <p>
            Studying Software Engineering at Ensign College and looking for
            opportunities to grow my skills through real-world experience.
          </p>
        </div>

        <div>
          <h2>Based In</h2>
          <p>Utah, United States</p>
        </div>
      </section>
    </main>
  );
}