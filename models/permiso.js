'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Permiso extends Model {
    static associate(models) {
      Permiso.belongsTo(models.Alumno,  { foreignKey: 'alumno_id',      as: 'alumno' });
      Permiso.belongsTo(models.Motivo,  { foreignKey: 'motivo_id',      as: 'motivo' });
      Permiso.belongsTo(models.Profesor,{ foreignKey: 'profesor_id',    as: 'profesor' });
      Permiso.belongsTo(models.Usuario, { foreignKey: 'registrado_por', as: 'registradoPor' });
    }
  }
  Permiso.init({
    alumno_id:        { type: DataTypes.INTEGER,      allowNull: true },
    motivo_id:        { type: DataTypes.INTEGER,      allowNull: true },
    profesor_id:      { type: DataTypes.INTEGER,      allowNull: true },
    registrado_por:   { type: DataTypes.INTEGER,      allowNull: true },
    // Snapshot al momento del registro
    dni_alumno:       { type: DataTypes.STRING(8),    allowNull: false },
    apellidos_alumno: { type: DataTypes.STRING(100),  allowNull: false },
    nombres_alumno:   { type: DataTypes.STRING(100),  allowNull: false },
    grado:            { type: DataTypes.STRING(5),    allowNull: false },
    seccion:          { type: DataTypes.STRING(1),    allowNull: false },
    motivo_texto:     { type: DataTypes.STRING(100),  allowNull: false },
    profesor_texto:   { type: DataTypes.STRING(100),  allowNull: false },
    fecha:            { type: DataTypes.DATEONLY,     allowNull: false },
    hora:             { type: DataTypes.TIME,         allowNull: false },
    descripcion:      { type: DataTypes.TEXT,         allowNull: true },
    estado: {
      type:         DataTypes.ENUM('Pendiente', 'Aprobado', 'Denegado'),
      allowNull:    false,
      defaultValue: 'Pendiente',
    },
  }, {
    sequelize,
    modelName: 'Permiso',
    tableName: 'permisos',
  });
  return Permiso;
};
