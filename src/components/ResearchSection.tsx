import { FIELDWORK_PHOTOS, pad2 } from '../data/portfolio';

export function ResearchSection() {
  const validPhotos = FIELDWORK_PHOTOS.filter((photo) => photo.src && photo.alt && photo.caption);
  if (!validPhotos.length) {
    return <div id="research-mount" />;
  }

  return (
    <div id="research-mount">
      <section className="research section wrap" id="research" aria-labelledby="research-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">OUT IN THE FIELD</p>
            <h2 id="research-title">
              Before the screens,
              <br />
              <em>the conversations.</em>
            </h2>
          </div>
          <p>Fieldwork, village visits, and the people behind the design questions.</p>
        </div>
        <div className="research-board">
          <div className="board-caption" aria-hidden="true">
            <span>OBSERVE / LISTEN / LEARN</span>
            <span>FIELD NOTES</span>
          </div>
          <div className="research-photos">
            {validPhotos.map((photo, index) => (
              <figure key={photo.src} className="research-photo">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  decoding="async"
                  width={700}
                  height={850}
                  style={photo.position ? { objectPosition: photo.position } : undefined}
                />
                <figcaption>
                  <span aria-hidden="true">{pad2(index + 1)}</span>
                  <p>
                    {photo.caption}
                    {photo.detail && <small>{photo.detail}</small>}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
