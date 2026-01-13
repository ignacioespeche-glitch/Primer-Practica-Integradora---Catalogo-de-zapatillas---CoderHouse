const express = require("express");
const Sneaker = require("../models/Sneaker");

const router = express.Router();

// GET todas las zapatillas
router.get("/", async (req, res) => {
  try {
    const sneakers = await Sneaker.find();
    res.json(sneakers);
  } catch (error) {
    res.status(500).json({ error: "Error al obtener zapatillas" });
  }
});

// GET zapatilla por ID
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const sneaker = await Sneaker.findById(id);

    if (!sneaker) {
      return res.status(404).json({ error: "Zapatilla no encontrada" });
    }

    res.json(sneaker);
  } catch (error) {
    res.status(400).json({ error: "ID inválido" });
  }
});

// POST crear zapatilla
router.post("/", async (req, res) => {
  try {
    const sneaker = new Sneaker(req.body);
    const savedSneaker = await sneaker.save();
    res.status(201).json(savedSneaker);
  } catch (error) {
    res.status(400).json({ error: "Error al crear zapatilla" });
  }
});
// PUT actualizar zapatilla
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const updatedSneaker = await Sneaker.findByIdAndUpdate(
      id,
      req.body,
      { new: true }
    );

    if (!updatedSneaker) {
      return res.status(404).json({ error: "Zapatilla no encontrada" });
    }

    res.json(updatedSneaker);
  } catch (error) {
    res.status(400).json({ error: "Error al actualizar zapatilla" });
  }
});
// DELETE eliminar zapatilla
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const deletedSneaker = await Sneaker.findByIdAndDelete(id);

    if (!deletedSneaker) {
      return res.status(404).json({ error: "Zapatilla no encontrada" });
    }

    res.json({ message: "Zapatilla eliminada correctamente" });
  } catch (error) {
    res.status(400).json({ error: "ID inválido" });
  }
});

module.exports = router;
