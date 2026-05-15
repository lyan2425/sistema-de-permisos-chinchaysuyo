'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Grado extends Model {
    static associate(models) {
      Grado.hasMany(models.Alumno, { foreignKey: 'grado_id', as: 'alumnos' });
    }
  }
  Grado.init({
    nombre:  { type: DataTypes.STRING(5),  allowNull: false },
    seccion: { type: DataTypes.STRING(1),  allowNull: false },
    activo:  { type: DataTypes.BOOLEAN, defaultValue: true },
  }, {
    sequelize,
    modelName: 'Grado',
    tableName: 'grados',
  });
  return Grado;
};
