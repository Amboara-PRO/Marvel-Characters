import express from "express";
import fs from "fs";
import cors from "cors";

const app = express();
const PORT = 3000;
const FILE_PATH = "./characters.json";

app.use(cors());
app.use(express.json());

function readData() {
  if (!fs.existsSync(FILE_PATH)) {
    fs.writeFileSync(FILE_PATH, JSON.stringify({ characters: [] }, null, 2));
  }
  return JSON.parse(fs.readFileSync(FILE_PATH));
}

function writeData(data) {
  fs.writeFileSync(FILE_PATH, JSON.stringify(data, null, 2));
}

app.get("/characters", (req, res) => {
  const data = readData();
  res.json(data.characters);
});

app.post("/characters", (req, res) => {
  const data = readData();
  const { name, realName, universe } = req.body;

  if (!name || !realName || !universe) {
    return res.status(400).json({ error: "Tous les champs sont requis" });
  }

  const newId =
    data.characters.length > 0
      ? Math.max(...data.characters.map((c) => c.id)) + 1
      : 1;

  const newChar = { id: newId, name, realName, universe };
  data.characters.push(newChar);
  writeData(data);

  res.status(201).json(newChar);
});

app.put("/characters/:id", (req, res) => {
  const data = readData();
  const id = parseInt(req.params.id);
  const { name, realName, universe } = req.body;

  const index = data.characters.findIndex((c) => c.id === id);
  if (index === -1) return res.status(404).json({ error: "Personnage non trouvé" });

  data.characters[index] = { id, name, realName, universe };
  writeData(data);

  res.json(data.characters[index]);
});

app.delete("/characters/:id", (req, res) => {
  const data = readData();
  const id = parseInt(req.params.id);

  data.characters = data.characters.filter((c) => c.id !== id);
  writeData(data);

  res.json({ message: "Personnage supprimé" });
});

app.listen(PORT, () => {
  console.log(`Serveur lancé sur http://localhost:${PORT}`);
});
