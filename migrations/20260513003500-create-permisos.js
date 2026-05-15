'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('permisos', {
      id: {
        type:          Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey:    true,
      },
      alumno_id: {
        type:       Sequelize.INTEGER,
        allowNull:  true,
        references: { model: 'alumnos', key: 'id' },
        onDelete:   'SET NULL',
      },
      motivo_id: {
        type:       Sequelize.INTEGER,
        allowNull:  true,
        references: { model: 'motivos', key: 'id' },
        onDelete:   'SET NULL',
      },
      profesor_id: {
        type:       Sequelize.INTEGER,
        allowNull:  true,
        references: { model: 'profesores', key: 'id' },
        onDelete:   'SET NULL',
      },
      registrado_por: {
        type:       Sequelize.INTEGER,
        allowNull:  true,
        references: { model: 'usuarios', key: 'id' },
        onDelete:   'SET NULL',
      },
      // Snapshot del alumno al momento del registro
      dni_alumno: {
        type:      Sequelize.STRING(8),
        allowNull: false,
      },
      apellidos_alumno: {
        type:      Sequelize.STRING(100),
        allowNull: false,
      },
      nombres_alumno: {
        type:      Sequelize.STRING(100),
        allowNull: false,
      },
      grado: {
        type:      Sequelize.STRING(5),
        allowNull: false,
      },
      seccion: {
        type:      Sequelize.STRING(1),
        allowNull: false,
      },
      motivo_texto: {
        type:      Sequelize.STRING(100),
        allowNull: false,
      },
      profesor_texto: {
        type:      Sequelize.STRING(100),
        allowNull: false,
      },
      fecha: {
        type:      Sequelize.DATEONLY,
        allowNull: false,
      },
      hora: {
        type:      Sequelize.TIME,
        allowNull: false,
      },
      descripcion: {
        type:      Sequelize.TEXT,
        allowNull: true,
      },
      estado: {
        type:         Sequelize.ENUM('Pendiente', 'Aprobado', 'Denegado'),
        allowNull:    false,
        defaultValue: 'Pendiente',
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
    await queryInterface.dropTable('permisos');
  },
};