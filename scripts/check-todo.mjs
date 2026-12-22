// Lists placeholders that still need real details. Run before publishing.
import { readFileSync } from "node:fs";

let count = 0;
for (const file of ["src/content/profile.ts", "src/content/projects.ts"]) {
  readFileSync(file, "utf8")
    .split("\n")
    .forEach((line, i) => {
      if (line.includes('"TODO')) {
        count++;
        console.log(`${file}:${i + 1}  ${line.trim()}`);
      }
    });
}
console.log(count ? `\n${count} placeholders left.` : "No placeholders left.");
process.exit(count ? 1 : 0);
