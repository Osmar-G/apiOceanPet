'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class ventas_detalle extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
  ventas_detalle.belongsTo(models.ventas, {
    foreignKey: 'id_venta',
    as: 'venta'
  });

  ventas_detalle.belongsTo(models.productos, {
    foreignKey: 'id_producto',
    as: 'producto'
  });
}
  }
  ventas_detalle.init({
    id_venta:{
      type:DataTypes.INTEGER,
    },
    id_producto: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    cantidad: {
      type: DataTypes.INTEGER(5),
      allowNull: false
    },
    precio: {
      type: DataTypes.DECIMAL(10,2),
      allowNull: false
    },
    subtotal: {
      type: DataTypes.DECIMAL(10,2),
      allowNull: false
    }
  }, {
    sequelize,
    modelName: 'ventas_detalle',
  });
  return ventas_detalle;
};