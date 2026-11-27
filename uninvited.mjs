import http from "node:http";
import { writeFile } from "node:fs/promises";
import { join } from "node:path";

const PORT = 5000;
const GUESTS_DIR = "./guests";

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json");

  if (req.method === "POST") {
    const guestName = req.url.slice(1);
    let body = "";

    req.on("data", (chunk) => {
      body += chunk;
    });

    req.on("end", async () => {
      try {
        if (!guestName) {
          res.statusCode = 500;
          res.end(JSON.stringify({ error: "server failed" }));
          return;
        }

        const filePath = join(GUESTS_DIR, `${guestName}.json`);
        
        await writeFile(filePath, body);

        res.statusCode = 201;
        res.end(body);
      } catch (err) {
        res.statusCode = 500;
        res.end(JSON.stringify({ error: "server failed" }));
      }
    });
  } else {
    res.statusCode = 500;
    res.end(JSON.stringify({ error: "server failed" }));
  }
});

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});