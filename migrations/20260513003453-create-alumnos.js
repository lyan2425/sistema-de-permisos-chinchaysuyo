'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('alumnos', {
      id: {
        type:          Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey:    true,
      },
      grado_id: {
        type:       Sequelize.INTEGER,
        allowNull:  true,
        references: { model: 'grados', key: 'id' },
        onDelete:   'SET NULL',
      },
      dni: {
        type:      Sequelize.STRING(8),
        allowNull: false,
        unique:    true,
      },
      apellidos: {
        type:      Sequelize.STRING(100),
        allowNull: false,
      },
      nombres: {
        type:      Sequelize.STRING(100),
        allowNull: false,
      },
      activo: {
        type:         Sequelize.BOOLEAN,
        allowNull:    false,
        defaultValue: true,
      },
      createdAt: {
        type:      Sequelize.DATE,
        allowNull: false,
      },
      updatedAt: {
        type:      Sequelize.DATE,
        allowNull: false,
      },
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('alumnos');
  },
};