const express = require("express");
const fs = require("fs");
const app = express();
const PORT = 3000;
const DB_FILE = "links.json";

app.use(express.json());
app.use(express.static("."));

// Load links from file
function loadLinks() {
  if (!fs.existsSync(DB_FILE)) return [];
  return JSON.parse(fs.readFileSync(DB_FILE));
}

// Save links to file
function saveLinks(links) {
  fs.writeFileSync(DB_FILE, JSON.stringify(links, null, 2));
}

// GET all links
app.get("/links", (req, res) => {
  res.json(loadLinks());
});

// POST a new link
app.post("/links", (req, res) => {
  const links = loadLinks();
  const newLink = { id: Date.now(), url: req.body.url };
  links.push(newLink);
  saveLinks(links);
  res.json(newLink);
});

// DELETE a link
app.delete("/links/:id", (req, res) => {
  let links = loadLinks();
  links = links.filter(l => l.id !== parseInt(req.params.id));
  saveLinks(links);
  res.json({ success: true });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
