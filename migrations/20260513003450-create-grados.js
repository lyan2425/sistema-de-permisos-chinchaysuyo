'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('grados', {
      id: {
        type:          Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey:    true,
      },
      nombre: {
        type:      Sequelize.STRING(5),
        allowNull: false,
      },
      seccion: {
        type:      Sequelize.STRING(1),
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

    await queryInterface.addConstraint('grados', {
      fields: ['nombre', 'seccion'],
      type:   'unique',
      name:   'unique_grado_seccion',
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('grados');
  },
};