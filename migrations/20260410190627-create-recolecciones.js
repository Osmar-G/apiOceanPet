'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('recolecciones', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      id_usuario: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'usuarios',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'RESTRICT'
      },
      peso_kg: {
        type: Sequelize.DECIMAL(10,2),
        allowNull: false
      },
      tipo_material: {
        type: Sequelize.STRING(20),
        allowNull: false
      },
      observaciones: {
        type: Sequelize.STRING(100),
        allowNull: true
      },
      createdAt: {
  allowNull: false,
  type: Sequelize.DATE,
  defaultValue: Sequelize.NOW
},
updatedAt: {
  allowNull: false,
  type: Sequelize.DATE,
  defaultValue: Sequelize.NOW
}
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('recolecciones');
  }
};