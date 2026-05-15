'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Motivo extends Model {
    static associate(models) {
      Motivo.hasMany(models.Permiso, { foreignKey: 'motivo_id', as: 'permisos' });
    }
  }
  Motivo.init({
    nombre: { type: DataTypes.STRING(100), allowNull: false, unique: true },
    activo: { type: DataTypes.BOOLEAN, defaultValue: true },
  }, {
    sequelize,
    modelName: 'Motivo',
    tableName: 'motivos',
  });
  return Motivo;
};
