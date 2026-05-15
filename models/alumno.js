'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Alumno extends Model {
    static associate(models) {
      Alumno.belongsTo(models.Grado, { foreignKey: 'grado_id', as: 'grado' });
      Alumno.hasMany(models.Permiso, { foreignKey: 'alumno_id', as: 'permisos' });
    }
  }
  Alumno.init({
    grado_id:  { type: DataTypes.INTEGER, allowNull: true },
    dni:       { type: DataTypes.STRING(8), allowNull: false, unique: true },
    apellidos: { type: DataTypes.STRING(100), allowNull: false },
    nombres:   { type: DataTypes.STRING(100), allowNull: false },
    activo:    { type: DataTypes.BOOLEAN, defaultValue: true },
  }, {
    sequelize,
    modelName: 'Alumno',
    tableName: 'alumnos',
  });
  return Alumno;
};
