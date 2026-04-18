'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class usuarios extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
  

  usuarios.hasMany(models.ventas, {
    foreignKey: 'id_usuario',
    as: 'ventas'
  });

  usuarios.hasMany(models.recolecciones, {
    foreignKey: 'id_usuario',
    as: 'recolecciones'
  });
}
  }
  usuarios.init({
    nombre:{
    type: DataTypes.STRING(50),
    allowNull: false
    }, 
    apellidoP: {
      type: DataTypes.STRING(50),
      allowNull: false
    },
    apellidoM: {
      type: DataTypes.STRING(50),
      allowNull: false
    },
    telefono: {
      type: DataTypes.STRING(15),
      allowNull: true
    },
    direccion: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    email: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    password: {
      type: DataTypes.STRING(255),
      allowNull: false
    },
    rol: {
      type: DataTypes.ENUM('administrador', 'usuario','empleado'),
      allowNull: false
    }
  }, {
    sequelize,
    modelName: 'usuarios',
  });
  return usuarios;
};