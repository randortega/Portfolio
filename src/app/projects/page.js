/* eslint-disable react/no-unescaped-entities */
const projects = [
  {
    title: 'AI Algorithm Visualization',
    description:
      'A Python project exploring genetic algorithms and how AI can find good solutions without checking every possible answer.',
    technologies: ['Python', 'Algorithms', 'AI'],
  },
  {
    title: 'Pass Rate Dashboard',
    description:
      'A student success dashboard designed to make college pass-rate data easier for students and instructors to understand.',
    technologies: ['Excel', 'Data Visualization', 'Dashboard Design'],
  },
  {
    title: 'React Component Projects',
    description:
      'A collection of React components built while learning component structure, props, events, styling, and user interaction.',
    technologies: ['React', 'JavaScript', 'CSS'],
  },
  {
    title: 'Java Data Structures & Algorithms',
    description:
      'Java projects focused on programming fundamentals, data structures, algorithms, and object-oriented programming.',
    technologies: ['Java', 'Data Structures', 'Algorithms'],
  },
];

export default function Projects() {
  return (
    <main className="page">
      <section className="pageHeader">
        <p className="eyebrow">MY WORK</p>

        <h1>Projects I've worked on.</h1>

        <p>
          Here are some of the projects I've worked on while studying
          Software Engineering and learning different programming technologies.
        </p>
      </section>

      <section className="projectsGrid">
        {projects.map((project) => (
          <article className="projectCard" key={project.title}>
            <div className="projectNumber">
              {String(projects.indexOf(project) + 1).padStart(2, '0')}
            </div>

            <h2>{project.title}</h2>

            <p>{project.description}</p>

            <div className="projectTechnologies">
              {project.technologies.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}