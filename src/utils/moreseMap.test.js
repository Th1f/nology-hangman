import * as morse from "./morseMap";

describe("textToMorse", () => {
  test("translate a single word uppercase", () => {
    expect(morse.textToMorse("SOS")).toBe("... --- ...");
  });
  test("translate a single word lowercase", () => {
    expect(morse.textToMorse("sos")).toBe("... --- ...");
  });
  test("translate a two word uppercase", () => {
    expect(morse.textToMorse("HI SOS")).toBe(".... ..   ... --- ...");
  });
  test("translate a two word lowercase", () => {
    expect(morse.textToMorse("hi sos")).toBe(".... ..   ... --- ...");
  });
  test("translate a two word mixedcase", () => {
    expect(morse.textToMorse("HI sos")).toBe(".... ..   ... --- ...");
  });
  test("multiple spaces", () => {
    expect(morse.textToMorse("HI   sos")).toBe(".... ..       ... --- ...");
  });
  test("invalid input", () => {
    expect(() => morse.textToMorse("..-")).toThrow("Invalid text");
  });
  test("single character", () => {
    expect(morse.textToMorse("s")).toBe("...");
  });
  test("empty string", () => {
    expect(morse.textToMorse("")).toBe("");
  });

  test("rount trip", () => {
    expect(
      morse.textToMorse(
        morse.morseToText(
          ".... ..   -- -.--   -. .- -- .   .. ...   .. .-. ...- .. -.",
        ),
      ),
    ).toBe(".... ..   -- -.--   -. .- -- .   .. ...   .. .-. ...- .. -.");
  });
});

describe("morseToText", () => {
  test("translate a single word", () => {
    expect(morse.morseToText("... --- ...")).toBe("SOS");
  });
  test("translate a two words", () => {
    expect(morse.morseToText(".... ..   ... --- ...")).toBe("HI SOS");
  });
  test("multiple spaces", () => {
    expect(morse.morseToText(".... ..       ... --- ...")).toBe("HI SOS");
  });
  test("invalid input", () => {
    expect(() => morse.morseToText("SOS")).toThrow("Invalid Morse code");
  });
  test("single character", () => {
    expect(morse.morseToText("...")).toBe("S");
  });
  test("empty string", () => {
    expect(morse.morseToText("")).toBe("");
  });

  test("round trip", () => {
    expect(morse.morseToText(morse.textToMorse("Hi my NamE is IrVin"))).toBe(
      "HI MY NAME IS IRVIN",
    );
  });
});
