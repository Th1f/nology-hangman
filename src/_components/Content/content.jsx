import { useState } from "react";
import styles from "./content.module.scss";
import ContentCard from "./ContentCard/contentCard";
export default function Content() {
  const [translated, setTranslated] = useState("");
  const [isTranslated, setisTranslated] = useState(false);
  const handleChangeTranslation = () => {
    setisTranslated(!isTranslated);
  };
  return (
    <div className={styles.contentContainer}>
      <div className={styles.contentToggleContainer}>
        <span className={!isTranslated ? styles.active : ""}>English</span>
        <button
          className={styles.swapButton}
          onClick={handleChangeTranslation}
          aria-label="Swap translation direction"
        >
          ⇄
        </button>
        <span className={isTranslated ? styles.active : ""}>Morse Code</span>
      </div>
      <div className={styles.contentCardsContainer}>
        <ContentCard
          setTranslated={setTranslated}
          isTranslated={isTranslated}
          content={translated}
        />
        <ContentCard
          title="MORSE CODE"
          setTranslated={setTranslated}
          isTranslated={!isTranslated}
          content={translated}
        />
      </div>
    </div>
  );
}
