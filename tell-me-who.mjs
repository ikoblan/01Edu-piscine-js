import { readdir } from "node:fs/promises";

const dirPath = process.argv[2] || ".";

async function tellMeWho() {
  try {
    const files = await readdir(dirPath);

    const guests = files
      .filter((file) => !file.startsWith("."))
      .map((file) => {
        const namePart = file.replace(".json", "");
        const parts = namePart.split("_");
        
        return `${parts[1]} ${parts[0]}`;
      });

    guests.sort((a, b) => a.localeCompare(b));

    guests.forEach((name, i) => {
      console.log(`${i + 1}. ${name}`);
    });
  } catch (error) {
  }
}

tellMeWho();