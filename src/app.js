
// IMPORTS
const express = require("express");
const mongoose = require("mongoose");
const sneakersRouter = require("./routes/sneakers.routes");

// APP
const app = express();
const PORT = 8080;

// MIDDLEWARES
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// CONEXIÓN A MONGODB
const MONGO_URL = "mongodb+srv://admin:loloynacho03.@cluster0.rkdupul.mongodb.net/?appName=Cluster0";

mongoose
  .connect(MONGO_URL)
  .then(() => console.log("✅ MongoDB conectado"))
  .catch((err) => console.error("❌ Error MongoDB:", err));

// RUTAS
app.use("/api/sneakers", sneakersRouter);

// RUTA DE PRUEBA
app.get("/", (req, res) => {
  res.send("🚀 API de Catálogo de Zapatillas funcionando");
});

// LEVANTAR SERVIDOR
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});

