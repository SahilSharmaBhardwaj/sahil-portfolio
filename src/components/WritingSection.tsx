import { SITE } from '../data/portfolio';

export function WritingSection() {
  return (
    <section className="writing section wrap" id="writing" aria-labelledby="writing-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">
            <span className="section-dot" aria-hidden="true" /> 04 / WRITING
          </p>
          <h2 id="writing-title">Notes on design.</h2>
        </div>
        <a className="text-link" href={SITE.mediumUrl} target="_blank" rel="noopener noreferrer">
          Visit my Medium <span aria-hidden="true">↗</span>
          <span className="sr-only">, opens in a new tab</span>
        </a>
      </div>

      <a className="story" href={SITE.articleUrl} target="_blank" rel="noopener noreferrer">
        <div className="story-art" aria-hidden="true">
          <span className="art-edition">A NOTE ON COLOUR, OWNERSHIP &amp; DESIGN</span>
          <strong>
            Who owns
            <br />
            <em>a colour?</em>
          </strong>
          <div className="swatches">
            <span>
              <i />
              <b>01</b>
            </span>
            <span>
              <i />
              <b>02</b>
            </span>
            <span>
              <i />
              <b>03</b>
            </span>
          </div>
          <span className="art-signature">SAHIL SHARMA / 001</span>
        </div>

        <div className="story-copy">
          <p className="eyebrow">
            DESIGN &amp; BUSINESS <span aria-hidden="true">·</span> 5 MIN READ
          </p>
          <h3>
            The Pantone
            <br />
            <em>Paradox.</em>
          </h3>
          <p>
            A shared language for colour. A business built around owning it. Some thoughts on the tension between
            consistency and control.
          </p>
          <div className="story-bottom">
            <span className="text-link">
              Read on Medium <span aria-hidden="true">↗</span>
              <span className="sr-only">, opens in a new tab</span>
            </span>
            <time dateTime="2025-12-11">11 DEC 2025</time>
          </div>
        </div>
      </a>
    </section>
  );
}
