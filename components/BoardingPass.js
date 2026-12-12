"use client";

import { getLocalizedEntryField } from "../lib/translations";
import styles from "./BoardingPass.module.css";
import BoardingPassHeader from "./BoardingPassHeader";
import BoardingPassRoute from "./BoardingPassRoute";
import BoardingPassSide from "./BoardingPassSide";
import BoardingPassStory from "./BoardingPassStory";
import BoardingPassStub from "./BoardingPassStub";
import { useLanguage } from "./LanguageProvider";

// The entry as a boarding pass, in the same style as the /review pass: a
// navy strip, then three columns. Left: the photo with the title,
// description and tags under it (BoardingPassSide). Middle: the route,
// passenger details and the story (BoardingPassStory). Right: a tear-off
// stub. Empty fields are left out rather than shown blank.
export default function BoardingPass({ entry }) {
  const { language, t } = useLanguage();
  const field = (name) => getLocalizedEntryField(entry, name, language);

  const date = field("date");
  const contributor = field("contributor");
  const story = field("story");
  // The order it was published in, e.g. "KH-001" (app/entries/[id]/page.js).
  const code = entry.flightNumber;
  const details = [
    [t.exhibit.passenger, contributor],
    [t.exhibit.date, date],
    [t.exhibit.flight, code],
  ].filter(([, value]) => value);

  return (
    <article className={styles.pass} data-reveal>
      <BoardingPassHeader />
      <BoardingPassSide
        images={entry.images}
        title={field("title")}
        description={field("description")}
        tags={field("tags")}
      />

      <div className={styles.main}>
        <BoardingPassRoute details={details} />
        {story ? (
          <BoardingPassStory story={story} contributor={contributor} />
        ) : null}
      </div>

      <BoardingPassStub code={code} date={date} />
    </article>
  );
}
