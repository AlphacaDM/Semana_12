const express = require("express");
const app = express();
app.use(express.json()); 

let tareas = [
  { id: 1, titulo: "Comprar mondongo", completada: false },
  { id: 2, titulo: "Irme a callejear", completada: true }
];

app.get("/", (req, res) => {
  res.send("API de tareas funcionando ");
});

app.get("/tareas", (req, res) => {
  res.json(tareas);
});

app.post("/tareas", (req, res) => {
  const nueva = {
    id: tareas.length + 1,
    titulo: req.body.titulo,
    completada: false
  };
  tareas.push(nueva);
  res.status(201).json(nueva);
});

app.put("/tareas/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const tarea = tareas.find(t => t.id === id);

  if (!tarea) return res.status(404).json({ mensaje: "Tarea no encontrada" });

  tarea.titulo = req.body.titulo || tarea.titulo;
  tarea.completada = req.body.completada ?? tarea.completada;

  res.json(tarea);
});

app.delete("/tareas/:id", (req, res) => {
  const id = parseInt(req.params.id);
  tareas = tareas.filter(t => t.id !== id);
  res.json({ mensaje: "Tarea eliminada correctamente" });
});

app.listen(3000, () => {
  console.log("Servidor ejecutándose en http://localhost:3000");
});
