'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('roles', [
      { nombre: 'admin',        descripcion: 'Acceso total al sistema',        activo: true, createdAt: new Date(), updatedAt: new Date() },
      { nombre: 'docente',      descripcion: 'Puede registrar y ver permisos', activo: true, createdAt: new Date(), updatedAt: new Date() },
      { nombre: 'visualizador', descripcion: 'Solo lectura',                   activo: true, createdAt: new Date(), updatedAt: new Date() },
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('roles', null, {});
  },
};