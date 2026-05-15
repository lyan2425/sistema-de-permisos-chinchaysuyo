'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('profesores', [
      { nombre_completo: 'Prof. Salas',   activo: true, createdAt: new Date(), updatedAt: new Date() },
      { nombre_completo: 'Prof. Luna',    activo: true, createdAt: new Date(), updatedAt: new Date() },
      { nombre_completo: 'Prof. Cruz',    activo: true, createdAt: new Date(), updatedAt: new Date() },
      { nombre_completo: 'Prof. Mendoza', activo: true, createdAt: new Date(), updatedAt: new Date() },
      { nombre_completo: 'Prof. Vargas',  activo: true, createdAt: new Date(), updatedAt: new Date() },
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('profesores', null, {});
  },
};