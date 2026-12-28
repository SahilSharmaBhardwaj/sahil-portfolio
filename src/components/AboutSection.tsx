import { EXPERIENCE, PRINCIPLES, SITE } from '../data/portfolio';

export function AboutSection() {
  return (
    <section className="about section wrap" id="about" aria-labelledby="about-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">
            <span className="section-dot" aria-hidden="true" /> 02 / ABOUT
          </p>
          <h2 id="about-title">
            I care about the work.
            <br />
            <em>And what comes after.</em>
          </h2>
        </div>
      </div>

      <div className="about-grid">
        <div className="about-copy">
          <p className="about-lead">I like the moment a messy problem starts making sense.</p>
          <p>
            My path into design started with computer applications and front-end development. Understanding how things
            work made me more curious about how they feel to the people using them.
          </p>
          <p>
            Today, I’m pursuing a Master of Design in UX at Chitkara University and working as a Product &amp; UX Intern
            at BondsPe in Delhi.
          </p>
          <p>
            I care about what happens after a screen looks good: whether someone understands it, whether it can be
            built, and whether I’ve followed the work through.
          </p>
          <a className="text-link" href={SITE.linkedinUrl} target="_blank" rel="noopener noreferrer">
            More about me on LinkedIn <span aria-hidden="true">↗</span>
            <span className="sr-only">, opens in a new tab</span>
          </a>
        </div>

        <div className="experience">
          <div className="experience-heading">
            <h3>Experience &amp; education</h3>
            <span aria-hidden="true">↙</span>
          </div>
          <ol>
            {EXPERIENCE.map((item) => (
              <li key={item.date} className={item.current ? 'current' : undefined}>
                <span className="experience-dot" aria-hidden="true" />
                <div>
                  <span className="experience-date">{item.date}</span>
                  <h4>{item.title}</h4>
                  <p>{item.org}</p>
                </div>
              </li>
            ))}
          </ol>
          <a className="text-link" href={SITE.resumeUrl} target="_blank" rel="noopener noreferrer">
            View my résumé <span aria-hidden="true">↗</span>
            <span className="sr-only">, opens in a new tab</span>
          </a>
        </div>
      </div>

      <div className="principles" aria-label="My design principles">
        {PRINCIPLES.map((principle) => (
          <div key={principle.number}>
            <span className="principle-number">{principle.number}</span>
            <h3>{principle.title}</h3>
            <p>{principle.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
