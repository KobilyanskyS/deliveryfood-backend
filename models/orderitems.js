'use strict';

export default function (sequelize, DataTypes) {
  const OrderItems = sequelize.define('OrderItems', {
    order_id: DataTypes.INTEGER,
    food_id: DataTypes.INTEGER,
    quantity: DataTypes.INTEGER,
  });

  OrderItems.associate = function(models) {
    OrderItems.belongsTo(models.Orders, { foreignKey: 'order_id' });
    OrderItems.belongsTo(models.Food, { foreignKey: 'food_id' });
  };

  return OrderItems;
}
