import { readFile, writeFile } from "node:fs/promises";

const [file, action, outputName] = process.argv.slice(2);

async function cypher() {
  try {
    if (!file || !action) return;

    const output = outputName || (action === "encode" ? "cypher.txt" : "clear.txt");
    const data = await readFile(file, "utf8");
    let result;

    if (action === "encode") {
      result = Buffer.from(data, "utf8").toString("base64");
    } else if (action === "decode") {
      result = Buffer.from(data, "base64").toString("utf8");
    } else {
      return;
    }

    await writeFile(output, result);
  } catch (err) {}
}

cypher();