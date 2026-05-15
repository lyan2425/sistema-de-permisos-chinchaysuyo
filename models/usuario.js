'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Usuario extends Model {
    static associate(models) {
      if (models.Rol) Usuario.belongsTo(models.Rol, { foreignKey: 'rol_id', as: 'rol' });
      if (models.Permiso) Usuario.hasMany(models.Permiso, { foreignKey: 'registrado_por', as: 'permisos' });
    }
  }
  Usuario.init({
    rol_id:   { type: DataTypes.INTEGER, allowNull: true },
    username: { type: DataTypes.STRING(50), allowNull: false, unique: true },
    password: { type: DataTypes.STRING(255), allowNull: false },
    activo:   { type: DataTypes.BOOLEAN, defaultValue: true },
  }, {
    sequelize,
    modelName: 'Usuario',
    tableName: 'usuarios',
  });
  return Usuario;
};