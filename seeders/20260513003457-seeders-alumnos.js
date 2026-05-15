'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const [grados] = await queryInterface.sequelize.query(`SELECT id, nombre, seccion FROM grados`);
    const gMap = {};
    grados.forEach(g => { gMap[`${g.nombre}-${g.seccion}`] = g.id; });

    await queryInterface.bulkInsert('alumnos', [
      { dni: '12345678', apellidos: 'García López',    nombres: 'Juan Carlos',      grado_id: gMap['3°-B'], activo: true, createdAt: new Date(), updatedAt: new Date() },
      { dni: '87654321', apellidos: 'Pérez Torres',    nombres: 'María Elena',      grado_id: gMap['4°-B'], activo: true, createdAt: new Date(), updatedAt: new Date() },
      { dni: '11223344', apellidos: 'Rodríguez Prado', nombres: 'Luis Miguel',      grado_id: gMap['1°-C'], activo: true, createdAt: new Date(), updatedAt: new Date() },
      { dni: '55667788', apellidos: 'Mamani Quispe',   nombres: 'Ana Patricia',     grado_id: gMap['2°-A'], activo: true, createdAt: new Date(), updatedAt: new Date() },
      { dni: '99887766', apellidos: 'Flores Ramos',    nombres: 'Pedro Antonio',    grado_id: gMap['2°-C'], activo: true, createdAt: new Date(), updatedAt: new Date() },
      { dni: '44556677', apellidos: 'Torres Huanca',   nombres: 'Sofía Valentina',  grado_id: gMap['5°-A'], activo: true, createdAt: new Date(), updatedAt: new Date() },
      { dni: '33445566', apellidos: 'Vargas Ccama',    nombres: 'Diego Fabricio',   grado_id: gMap['3°-D'], activo: true, createdAt: new Date(), updatedAt: new Date() },
      { dni: '22334455', apellidos: 'Huanca Condori',  nombres: 'Rosa Mery',        grado_id: gMap['4°-A'], activo: true, createdAt: new Date(), updatedAt: new Date() },
      { dni: '66778899', apellidos: 'Quispe Lazo',     nombres: 'Carlos Alberto',   grado_id: gMap['5°-B'], activo: true, createdAt: new Date(), updatedAt: new Date() },
      { dni: '00112233', apellidos: 'Lazo Paredes',    nombres: 'Valeria Milagros', grado_id: gMap['1°-A'], activo: true, createdAt: new Date(), updatedAt: new Date() },
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('alumnos', null, {});
  },
};