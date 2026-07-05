export const MORSE_MAP = {
  A: ".-",
  B: "-...",
  C: "-.-.",
  D: "-..",
  E: ".",
  F: "..-.",
  G: "--.",
  H: "....",
  I: "..",
  J: ".---",
  K: "-.-",
  L: ".-..",
  M: "--",
  N: "-.",
  O: "---",
  P: ".--.",
  Q: "--.-",
  R: ".-.",
  S: "...",
  T: "-",
  U: "..-",
  V: "...-",
  W: ".--",
  X: "-..-",
  Y: "-.--",
  Z: "--..",
};

export const textToMorse = (s) => {
  //Matches anything that is not letters or whitespaces
  if (/[^A-Z\s]/i.test(s)) {
    throw Error("Invalid text");
  }
  let res = "";
  for (const c of s) {
    //Handle white spaces
    if (c === " ") {
      res += " ";
    } else {
      res += MORSE_MAP[c.toUpperCase()];
    }
    res += " ";
  }
  return res.slice(0, res.length - 1);
};

export const morseToText = (s) => {
  return s
    .trim()
    .split(/\s{2,}/)
    .map((word) =>
      word
        .trim()
        .split(/\s+/)
        .filter(Boolean)
        .map(
          (code) =>
            Object.keys(MORSE_MAP).find((k) => MORSE_MAP[k] === code) ??
            (() => {
              throw new Error("Invalid Morse code");
            })(),
        )
        .join(""),
    )
    .join(" ");
};
