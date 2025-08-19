'use strict';

export default function (sequelize, DataTypes) {
  const Users = sequelize.define('Users', {
    name: DataTypes.STRING,
    password: DataTypes.STRING,
    otp_code: DataTypes.INTEGER,
    address: DataTypes.STRING,
    refresh_token: DataTypes.STRING
  });

  Users.associate = function(models) {
    Users.hasMany(models.Orders, { foreignKey: 'user_id' });
    Users.hasMany(models.OrderItems, { foreignKey: 'user_id' });
  };

  return Users;
}