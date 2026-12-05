const http = require("http");
const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname);
const lbFile = path.join(root, "leaderboard.json");
const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".json": "application/json",
  ".pdf": "application/pdf"
};

function readLb() {
  try {
    if (!fs.existsSync(lbFile)) return [];
    const arr = JSON.parse(fs.readFileSync(lbFile, "utf8"));
    return Array.isArray(arr) ? arr : [];
  } catch { return []; }
}

function writeLb(arr) {
  try { fs.writeFileSync(lbFile, JSON.stringify(arr, null, 2), "utf8"); } catch {}
}

http.createServer((req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") { res.writeHead(204); return res.end(); }

  const urlPath = decodeURIComponent((req.url || "/").split("?")[0]);

  if (urlPath === "/api/leaderboard") {
    if (req.method === "GET") {
      const list = readLb().sort((a, b) => (b.score - a.score) || (a.timeSec - b.timeSec)).slice(0, 100);
      res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
      return res.end(JSON.stringify(list));
    }
    if (req.method === "POST") {
      let body = "";
      req.on("data", chunk => { body += chunk; if (body.length > 8192) req.destroy(); });
      req.on("end", () => {
        try {
          const item = JSON.parse(body);
          const entry = {
            name: String(item.name || "Student").slice(0, 40),
            college: String(item.college || "KTU").slice(0, 40),
            score: Math.max(0, Math.min(12, Number(item.score) || 0)),
            total: 12,
            timeSec: Math.max(1, Math.min(900, Number(item.timeSec) || 900)),
            date: new Date().toISOString().slice(0, 10)
          };
          const list = readLb();
          list.push(entry);
          list.sort((a, b) => (b.score - a.score) || (a.timeSec - b.timeSec));
          const trimmed = list.slice(0, 200);
          writeLb(trimmed);
          res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
          return res.end(JSON.stringify(trimmed.slice(0, 100)));
        } catch {
          res.writeHead(400); return res.end("Bad JSON");
        }
      });
      return;
    }
  }

  const rel = urlPath === "/" ? "index.html" : urlPath.replace(/^\/+/, "");
  const fp = path.resolve(root, rel);
  if (!fp.toLowerCase().startsWith(root.toLowerCase())) {
    res.writeHead(403); return res.end("Forbidden");
  }
  fs.readFile(fp, (err, data) => {
    if (err) {
      res.writeHead(404); return res.end("Not Found");
    }
    const ext = path.extname(fp).toLowerCase();
    res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream" });
    res.end(data);
  });
}).listen(8080, () => console.log("SAC Learn GCEST103 running at http://localhost:8080"));
