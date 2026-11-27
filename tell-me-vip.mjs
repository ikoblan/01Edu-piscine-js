import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const dirPath = process.argv[2];

async function generateVipList() {
  try {
    if (!dirPath) return;

    const files = await readdir(dirPath);
    const guestPromises = files
      .filter((file) => !file.startsWith("."))
      .map(async (file) => {
        const content = await readFile(join(dirPath, file), "utf8");
        const parsed = JSON.parse(content);
        
        if (!parsed.firstname || !parsed.lastname) {
          const namePart = file.replace(".json", "");
          const parts = namePart.split("_");
          parsed.firstname = parts[0];
          parsed.lastname = parts[1];
        }
        return parsed;
      });

    const guests = await Promise.all(guestPromises);

    const vipGuests = guests
      .filter((guest) => guest.answer && guest.answer.toLowerCase() === "yes")
      .sort((a, b) => {
        const lastDiff = a.lastname.localeCompare(b.lastname);
        return lastDiff !== 0 ? lastDiff : a.firstname.localeCompare(b.firstname);
      });

    const output = vipGuests
      .map((g, i) => `${i + 1}. ${g.lastname} ${g.firstname}`)
      .join("\n");

    await writeFile("vip.txt", output);
  } catch (err) {}
}

generateVipList();