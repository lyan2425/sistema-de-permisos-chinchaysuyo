'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('motivos', [
      { nombre: 'Cita médica',         activo: true, createdAt: new Date(), updatedAt: new Date() },
      { nombre: 'Control médico',      activo: true, createdAt: new Date(), updatedAt: new Date() },
      { nombre: 'Consulta médica',     activo: true, createdAt: new Date(), updatedAt: new Date() },
      { nombre: 'Emergencia familiar', activo: true, createdAt: new Date(), updatedAt: new Date() },
      { nombre: 'Trámite familiar',    activo: true, createdAt: new Date(), updatedAt: new Date() },
      { nombre: 'Viaje familiar',      activo: true, createdAt: new Date(), updatedAt: new Date() },
      { nombre: 'Otro',                activo: true, createdAt: new Date(), updatedAt: new Date() },
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('motivos', null, {});
  },
};