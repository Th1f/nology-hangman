import styles from "./header.module.scss";

export default function Header() {
  return (
    <div className={styles.headerContainer}>
      <h1>Morse Translator</h1>
      <span>English to Morse Code</span>
      <span className={styles.motif} aria-hidden="true">
        ·−·· ·−· −−−
      </span>
    </div>
  );
}
