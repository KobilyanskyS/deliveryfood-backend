'use strict';

export default function (sequelize, DataTypes) {
  const Food = sequelize.define('Food', {
    name: DataTypes.STRING,
    restaurant_id: DataTypes.INTEGER,
    composition: DataTypes.STRING,
    price: DataTypes.INTEGER,
    img_src: DataTypes.STRING
  });

  Food.associate = function(models) {
    Food.belongsTo(models.Restaurants, { foreignKey: 'restaurant_id' });
    Food.hasMany(models.OrderItems, { foreignKey: 'food_id' });
  };

  return Food;
}