import fs from "node:fs";
const { MAKEFUN_INPUT_DIR: input = "/input", MAKEFUN_OUTPUT_DIR: output = "/output" } = process.env;
const name = fs.readdirSync(input).find((file) => file.endsWith(".in")) as string;
const text = fs.readFileSync(input + "/" + name, "latin1");
const swapped = text.replace(/[a-zA-Z]/g, (letter) =>
  letter < "a" ? letter.toLowerCase() : letter.toUpperCase(),
);
fs.writeFileSync(output + "/" + name.slice(0, -3) + ".out", swapped, "latin1");
