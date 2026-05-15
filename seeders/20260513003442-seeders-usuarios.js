'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const [roles] = await queryInterface.sequelize.query(`SELECT id, nombre FROM roles`);
    const adminRol = roles.find(r => r.nombre === 'admin');

    await queryInterface.bulkInsert('usuarios', [
      {
        rol_id:        adminRol.id,
        username:      'admin',
        // password: admin123
        password_hash: '$2b$12$KIXCrqmNR9Q1V7nzY4MK7O1H5s2XUz8.Y6u1F3b2QK4VmHQwEuQ2O',
        activo:        true,
        ultimo_acceso: null,
        createdAt:     new Date(),
        updatedAt:     new Date(),
      },
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('usuarios', null, {});
  },
};