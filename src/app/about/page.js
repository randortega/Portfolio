/* eslint-disable react/no-unescaped-entities */
export default function About() {
  return (
    <main className="page">
      <section className="pageHeader">
        <p className="eyebrow">ABOUT ME</p>
        <h1>A little about me.</h1>
        <p>
          I'm a Software Engineering student who enjoys learning how
          technology works and building things with code.
        </p>
      </section>

      <section className="aboutGrid">
        <div className="aboutCard">
          <h2>Education</h2>
          <h3>Ensign College</h3>
          <p>
            I'm currently studying Software Engineering at Ensign College
            in Salt Lake City, Utah.
          </p>
          <p>
            Expected graduation: April 2027
          </p>
        </div>

        <div className="aboutCard">
          <h2>My Goal</h2>
          <p>
            I'm looking for an internship where I can build real-world
            experience, work with other developers, and continue improving
            my programming skills.
          </p>
        </div>

        <div className="aboutCard">
          <h2>Skills</h2>
          <div className="skills">
            <span>JavaScript</span>
            <span>React</span>
            <span>Python</span>
            <span>Java</span>
            <span>HTML</span>
            <span>Git</span>
            <span>Windows</span>
          </div>
        </div>

        <div className="aboutCard">
          <h2>What I Enjoy</h2>
          <p>
            I enjoy working on programming projects, learning new
            technologies, and figuring out how to solve problems with code.
            I'm especially interested in software development and algorithms.
          </p>
        </div>
      </section>
    </main>
  );
}