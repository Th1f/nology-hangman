import { useState } from "react";
import styles from "./contentCard.module.scss";
import { textToMorse, morseToText } from "../../../utils/morseMap.js";
export default function ContentCard({
  title = "ENGLISH",
  isTranslated = false,
  setTranslated,
  content = "",
}) {
  const [input, setInput] = useState("");
  const [copied, setCopied] = useState(false);
  const hangleInputVal = (e) => {
    const value = e.target.value;
    setInput(value);
    if (title === "ENGLISH") {
      setTranslated(textToMorse(value));
    } else {
      setTranslated(morseToText(value));
    }
  };
  const handleClear = () => {
    setInput("");
    setTranslated("");
  };
  const handleCopy = async () => {
    if (!content) return;
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard unavailable — silently ignore */
    }
  };
  return (
    <div
      className={
        isTranslated
          ? `${styles.contentCardContainer} ${styles.translated}`
          : styles.contentCardContainer
      }
    >
      <div className={styles.cardHeader}>
        <span>{title}</span>
        {isTranslated ? (
          <button
            type="button"
            className={styles.cardAction}
            onClick={handleCopy}
            disabled={!content}
          >
            {copied ? "Copied!" : "Copy"}
          </button>
        ) : (
          <button
            type="button"
            className={styles.cardAction}
            onClick={handleClear}
            disabled={!input}
          >
            Clear
          </button>
        )}
      </div>
      <div className={styles.divider}></div>
      {!isTranslated ? (
        <textarea
          className={styles.cardInput}
          value={input}
          onChange={hangleInputVal}
          placeholder={
            title === "ENGLISH"
              ? "Type English here…"
              : "Type Morse code here…"
          }
        ></textarea>
      ) : (
        <div className={`${styles.cardInput} ${styles.cardOutput}`}>
          {content || (
            <span className={styles.placeholder}>Translation appears here…</span>
          )}
        </div>
      )}
    </div>
  );
}
