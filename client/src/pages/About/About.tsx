
import { about } from '../../data/about';
import './about.css';

function About() {
  return (
    <main className="about__container">
      <h1>Sobre el autor</h1>

      <section className="about__presentation">
        <p>{about.personalInfo}</p>
      </section>

      <section className="about__education">
        <details>
          <summary>Formación académica</summary>

          {about.education.map((item) => (
            <article key={item.institution}>
              <h3>{item.degree}</h3>
              <p>{item.institution}</p>
              <p>{item.period}</p>
              <p>{item.location}</p>
            </article>
          ))}
        </details>
      </section>

      <section className="about__experience">
        <details>
          <summary>Experiencia profesional</summary>

          {about.experience.map((item) => (
            <article key={item.institution}>
              <h3>{item.position}</h3>
              <p>{item.institution}</p>
              <p>{item.period}</p>
              <p>{item.location}</p>
              <p>{item.description}</p>
            </article>
          ))}
        </details>
      </section>

      <section className="about__purpose">
        <h2>¿Por qué English LMS?</h2>
        <p>{about.projectPurpose}</p>
      </section>

      <section className="about__technologies">
        <h2>Tecnologías utilizadas</h2>

        <ul>
          {about.technologies.map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>
      </section>

      <section className="about__repository">
        <h2>Repositorio del proyecto</h2>

        <a
          href={about.repositoryUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Consultar proyecto en GitHub
        </a>
      </section>
    </main>
  );
}

export default About;
