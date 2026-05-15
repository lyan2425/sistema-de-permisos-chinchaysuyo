'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Profesor extends Model {
    static associate(models) {
      Profesor.hasMany(models.Permiso, { foreignKey: 'profesor_id', as: 'permisos' });
    }
  }
  Profesor.init({
    nombre_completo: { type: DataTypes.STRING(100), allowNull: false },
    activo:          { type: DataTypes.BOOLEAN, defaultValue: true },
  }, {
    sequelize,
    modelName: 'Profesor',
    tableName: 'profesores',
  });
  return Profesor;
};
