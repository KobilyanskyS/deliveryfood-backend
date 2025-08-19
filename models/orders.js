'use strict';

export default function (sequelize, DataTypes) {
  const Orders = sequelize.define('Orders', {
    user_id: DataTypes.INTEGER,
    restaurant_id: DataTypes.INTEGER,
    total_price: DataTypes.INTEGER,
    status: DataTypes.STRING
  });

  Orders.associate = function(models) {
    Orders.belongsTo(models.Users, { foreignKey: 'user_id' });
    Orders.belongsTo(models.Restaurants, { foreignKey: 'restaurant_id' });
    Orders.hasMany(models.OrderItems, { foreignKey: 'order_id' });
  };

  return Orders;
}