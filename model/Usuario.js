const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");
const Rol = require("./Rol");

const Usuario = sequelize.define("Usuario", {
  nombre: {
    type: DataTypes.STRING,
    allowNull: false
  },
  correo: {
    type: DataTypes.STRING,
    unique: true
  }
});

// Relación: un Rol tiene muchos Usuarios
Rol.hasMany(Usuario, { foreignKey: "rolId" });
Usuario.belongsTo(Rol, { foreignKey: "rolId" });

module.exports = Usuario;