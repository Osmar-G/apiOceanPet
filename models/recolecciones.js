'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class recolecciones extends Model {
   static associate(models) {
  recolecciones.belongsTo(models.usuarios, {
    foreignKey: 'id_usuario',
    as: 'usuario'
  });
}
  }
  recolecciones.init({
    id_usuario:{
     type: DataTypes.INTEGER,
     allowNull: false
    },
    peso_kg:{
      type: DataTypes.DECIMAL(10,2),
      allowNull: false
    },
    tipo_material: {
      type: DataTypes.STRING(20),
      allowNull: false
    },
    observaciones: {
      type: DataTypes.STRING(100),
      allowNull: true
    }
  }, {
    sequelize,
    modelName: 'recolecciones',
  });
  return recolecciones;
};