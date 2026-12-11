import { ArrowRight } from 'lucide-react';
import { TRACKS } from '../../data/tracks';
import './home.css';

const NUMBER_WORDS = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'];
const COUNT_WORD = NUMBER_WORDS[TRACKS.length] ?? String(TRACKS.length);

export function TracksPreview() {
  return (
    <section className="aq-home-section aq-home-section--sunken" aria-labelledby="aq-home-tracks-title">
      <div className="aq-container">
        <header className="aq-home-head">
          <div className="aq-home-head__main">
            <p className="aq-label aq-home-eyebrow">Research tracks</p>
            <h2 id="aq-home-tracks-title" className="aq-home-title">
              {COUNT_WORD} tracks
            </h2>
          </div>
          <div className="aq-home-head__aside">
            <p>Choose the track that best fits your paper. Full topic lists are on the tracks page.</p>
            <a className="aq-home-link" href="/tracks">
              All tracks and topics
              <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" focusable="false" />
            </a>
          </div>
        </header>

        <ul className="aq-home-tracks">
          {TRACKS.map((track) => (
            <li className="aq-home-track" key={track.id}>
              <p className="aq-home-code" aria-hidden="true">
                {track.code}
              </p>
              <h3 className="aq-home-track__title">
                <a href={`/tracks#${track.id}`}>
                  <span className="aq-sr-only">{track.code}: </span>
                  {track.title}
                </a>
              </h3>
              <p className="aq-home-track__summary">{track.summary}</p>
              <span className="aq-home-track__more" aria-hidden="true">
                Topics
                <ArrowRight size={14} strokeWidth={2} />
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
