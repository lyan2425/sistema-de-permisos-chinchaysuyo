'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const gradosData = [];
    for (const g of ['1°', '2°', '3°', '4°', '5°']) {
      for (const s of ['A', 'B', 'C', 'D']) {
        gradosData.push({
          nombre:    g,
          seccion:   s,
          activo:    true,
          createdAt: new Date(),
          updatedAt: new Date(),
        });
      }
    }
    await queryInterface.bulkInsert('grados', gradosData);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('grados', null, {});
  },
};