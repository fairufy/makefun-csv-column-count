import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";

// Scanner: a double-quote toggles in-quote except an escaped "" inside
// quotes; commas outside quotes add a field; an empty line counts as 1 field.
const inputDir = "/input";
const outputDir = "/output";
const fileName = readdirSync(inputDir).find((file) => file.endsWith(".in"))!;
const testId = fileName.slice(0, -3);
const text = readFileSync(`${inputDir}/${fileName}`, "utf8");
const lines = text.split("\n");
lines.pop();

const counts: string[] = [];
for (const line of lines) {
  let fields = 1;
  let inQuotes = false;
  for (let index = 0; index < line.length; index += 1) {
    const character = line[index];
    if (character === '"') {
      if (inQuotes && line[index + 1] === '"') {
        index += 1;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (character === "," && !inQuotes) {
      fields += 1;
    }
  }
  counts.push(String(fields));
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/${testId}.out`, counts.join("\n") + "\n");
