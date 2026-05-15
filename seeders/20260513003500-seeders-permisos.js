'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const [alumnos]    = await queryInterface.sequelize.query(`SELECT id, dni FROM alumnos`);
    const [motivos]    = await queryInterface.sequelize.query(`SELECT id, nombre FROM motivos`);
    const [profesores] = await queryInterface.sequelize.query(`SELECT id, nombre_completo FROM profesores`);

    const aMap = {};
    alumnos.forEach(a => { aMap[a.dni] = a.id; });

    const mMap = {};
    motivos.forEach(m => { mMap[m.nombre] = m.id; });

    const pMap = {};
    profesores.forEach(p => { pMap[p.nombre_completo] = p.id; });

    const hoy   = new Date();
    const ayer  = new Date(); ayer.setDate(ayer.getDate() - 1);
    const antes = new Date(); antes.setDate(antes.getDate() - 3);
    const toDate = (d) => d.toISOString().split('T')[0];

    await queryInterface.bulkInsert('permisos', [
      {
        alumno_id:        aMap['12345678'],
        motivo_id:        mMap['Cita médica'],
        profesor_id:      pMap['Prof. Salas'],
        registrado_por:   1,
        dni_alumno:       '12345678',
        apellidos_alumno: 'García López',
        nombres_alumno:   'Juan Carlos',
        grado:            '3°',
        seccion:          'B',
        motivo_texto:     'Cita médica',
        profesor_texto:   'Prof. Salas',
        fecha:            toDate(hoy),
        hora:             '07:43:00',
        descripcion:      'Control de rutina en clínica San Pablo',
        estado:           'Aprobado',
        createdAt: new Date(), updatedAt: new Date(),
      },
      {
        alumno_id:        aMap['87654321'],
        motivo_id:        mMap['Trámite familiar'],
        profesor_id:      pMap['Prof. Cruz'],
        registrado_por:   1,
        dni_alumno:       '87654321',
        apellidos_alumno: 'Pérez Torres',
        nombres_alumno:   'María Elena',
        grado:            '4°',
        seccion:          'B',
        motivo_texto:     'Trámite familiar',
        profesor_texto:   'Prof. Cruz',
        fecha:            toDate(hoy),
        hora:             '11:20:00',
        descripcion:      null,
        estado:           'Pendiente',
        createdAt: new Date(), updatedAt: new Date(),
      },
      {
        alumno_id:        aMap['11223344'],
        motivo_id:        mMap['Consulta médica'],
        profesor_id:      pMap['Prof. Luna'],
        registrado_por:   1,
        dni_alumno:       '11223344',
        apellidos_alumno: 'Rodríguez Prado',
        nombres_alumno:   'Luis Miguel',
        grado:            '1°',
        seccion:          'C',
        motivo_texto:     'Consulta médica',
        profesor_texto:   'Prof. Luna',
        fecha:            toDate(hoy),
        hora:             '08:00:00',
        descripcion:      'Consulta neurológica programada',
        estado:           'Aprobado',
        createdAt: new Date(), updatedAt: new Date(),
      },
      {
        alumno_id:        aMap['55667788'],
        motivo_id:        mMap['Viaje familiar'],
        profesor_id:      pMap['Prof. Mendoza'],
        registrado_por:   1,
        dni_alumno:       '55667788',
        apellidos_alumno: 'Mamani Quispe',
        nombres_alumno:   'Ana Patricia',
        grado:            '2°',
        seccion:          'A',
        motivo_texto:     'Viaje familiar',
        profesor_texto:   'Prof. Mendoza',
        fecha:            toDate(ayer),
        hora:             '09:00:00',
        descripcion:      'No se pudo verificar el motivo del viaje',
        estado:           'Denegado',
        createdAt: new Date(), updatedAt: new Date(),
      },
      {
        alumno_id:        aMap['99887766'],
        motivo_id:        mMap['Control médico'],
        profesor_id:      pMap['Prof. Luna'],
        registrado_por:   1,
        dni_alumno:       '99887766',
        apellidos_alumno: 'Flores Ramos',
        nombres_alumno:   'Pedro Antonio',
        grado:            '2°',
        seccion:          'C',
        motivo_texto:     'Control médico',
        profesor_texto:   'Prof. Luna',
        fecha:            toDate(antes),
        hora:             '08:15:00',
        descripcion:      null,
        estado:           'Aprobado',
        createdAt: new Date(), updatedAt: new Date(),
      },
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('permisos', null, {});
  },
};