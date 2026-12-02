const http = require("http");
const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname);
const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".json": "application/json"
};

http.createServer((req, res) => {
  const urlPath = decodeURIComponent((req.url || "/").split("?")[0]);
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
