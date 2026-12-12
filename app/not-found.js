import collection from "../collection.config.js";
import Header from "../components/Header";
import NotFoundContent from "../components/NotFoundContent";
import styles from "./page.module.css";

export const metadata = {
  title: `Page not found — ${collection.name}`,
};

// Shown for every address that doesn't exist and every missing entry
// (notFound() in app/entries/[id]/page.js), with a real 404 status.
export default function NotFound() {
  return (
    <main className={styles.page}>
      <Header />
      <NotFoundContent />
    </main>
  );
}
