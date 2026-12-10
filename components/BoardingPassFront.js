"use client";

import { getLocalizedEntryField } from "../lib/translations";
import styles from "./BoardingPass.module.css";
import BoardingPassHeader from "./BoardingPassHeader";
import BoardingPassRoute from "./BoardingPassRoute";
import BoardingPassStub from "./BoardingPassStub";
import BoardingPassTurn from "./BoardingPassTurn";
import EntryGallery from "./EntryGallery";
import { useLanguage } from "./LanguageProvider";

// The front of the boarding pass, in the same style as the /review pass:
// a navy strip, then the photo, the ticket (route, details, title,
// description, tags, "Read the story") and a tear-off stub. The story is
// on the back (BoardingPassBack); `onTurn` is null when there is none.
// Empty fields are left out rather than shown blank.
export default function BoardingPassFront({ entry, onTurn, turnRef }) {
  const { language, t } = useLanguage();
  const field = (name) => getLocalizedEntryField(entry, name, language);

  const title = field("title");
  const story = field("story");
  const description = field("description");
  const date = field("date");
  const tags = field("tags");
  // A short flight code made from the entry's id, e.g. "03E1".
  const code = String(entry.id).slice(0, 4).toUpperCase();
  const details = [
    [t.exhibit.passenger, field("contributor")],
    [t.exhibit.date, date],
    [t.exhibit.flight, `PNH ${code}`],
  ].filter(([, value]) => value);

  // The orange swoosh goes under the title's last word (the whole title
  // when it has no spaces, as Khmer titles often don't).
  const shown = title || t.untitledEntry;
  const cut = shown.lastIndexOf(" ");

  return (
    <article className={styles.pass}>
      <BoardingPassHeader />
      <div className={styles.photo}>
        <EntryGallery images={entry.images} title={title} />
      </div>

      <div className={styles.main}>
        <BoardingPassRoute details={details} />
        <h1 className={styles.title}>
          {cut > 0 ? `${shown.slice(0, cut)} ` : null}
          <span className={styles.highlight}>{shown.slice(cut + 1)}</span>
        </h1>
        {/* With no story, the back shows the description instead. */}
        {story && description ? (
          <p className={styles.explain}>{description}</p>
        ) : null}
        {tags && tags.length > 0 ? (
          <ul className={styles.tags}>
            {tags.map((tag, index) => (
              <li className={styles.tag} key={index}>
                {tag}
              </li>
            ))}
          </ul>
        ) : null}
        {onTurn ? (
          <div className={styles.turnRow}>
            <BoardingPassTurn
              ref={turnRef}
              label={t.exhibit.turnOver}
              onClick={onTurn}
            />
          </div>
        ) : null}
      </div>

      <BoardingPassStub code={code} date={date} />
    </article>
  );
}
