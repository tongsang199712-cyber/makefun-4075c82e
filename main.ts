import fs from "node:fs";

// Swap the case of every ASCII letter; all other bytes pass through.
// Reading and writing as latin1 maps bytes 0-255 one-to-one, so non-ASCII
// bytes, a BOM, blank lines, and control characters survive untouched and
// the output has exactly as many bytes as the input.
const { MAKEFUN_INPUT_DIR: inputDir = "/input", MAKEFUN_OUTPUT_DIR: outputDir = "/output" } = process.env;
const name = fs.readdirSync(inputDir).find((file) => file.endsWith(".in")) as string;
const text = fs.readFileSync(inputDir + "/" + name, "latin1");
const swapped = text.replace(/[a-zA-Z]/g, (letter) =>
  letter < "a" ? letter.toLowerCase() : letter.toUpperCase(),
);
fs.writeFileSync(outputDir + "/" + name.slice(0, -3) + ".out", swapped, "latin1");
