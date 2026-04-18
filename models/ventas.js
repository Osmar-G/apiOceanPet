'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class ventas extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
   static associate(models) {
  ventas.belongsTo(models.usuarios, {
    foreignKey: 'id_usuario',
    as: 'usuario'
  });

  ventas.hasMany(models.ventas_detalle, {
    foreignKey: 'id_venta',
    as: 'detalles'
  });
}
  }
  ventas.init({
    id_usuario:{
      type: DataTypes.INTEGER,
      allowNull: false
    },
    fecha_venta: {
      type: DataTypes.DATE,
      allowNull: false
    }
  }, {
    sequelize,
    modelName: 'ventas',
  });
  return ventas;
};