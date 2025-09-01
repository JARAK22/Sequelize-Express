const express = require("express");
const sequelize = require("./config/db.js");
const Usuario = require("./model/Usuario.js");
const Rol = require("./model/Rol.js");

const app = express();
app.use(express.json());

// Sincronizar con la BD
sequelize.sync({ force: false })
  .then(() => console.log("Tablas listas"))
  .catch(err => console.error("Error:", err));

// Crear un Rol
app.post("/roles", async (req, res) => {
  const rol = await Rol.create(req.body);
  res.json(rol);
});

// Crear un Usuario con rol
app.post("/usuarios", async (req, res) => {
  const usuario = await Usuario.create(req.body);
  res.json(usuario);
});

// Listar usuarios con su rol
app.get("/usuarios", async (req, res) => {
  const usuarios = await Usuario.findAll({ include: Rol });
  res.json(usuarios);
});

// Listar roles con usuarios
app.get("/roles", async (req, res) => {
  const roles = await Rol.findAll({ include: Usuario });
  res.json(roles);
});

app.listen(3000, () => console.log("Servidor en http://localhost:3000"));
