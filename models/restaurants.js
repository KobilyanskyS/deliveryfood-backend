'use strict';

export default function (sequelize, DataTypes) {
  const Restaurants = sequelize.define('Restaurants', {
    name: DataTypes.STRING,
    raiting: DataTypes.FLOAT,
    delivery_time: DataTypes.INTEGER,
    img_src: DataTypes.STRING,
    amount_price: DataTypes.INTEGER,
    category: DataTypes.STRING,
  });

  Restaurants.associate = function(models) {
    Restaurants.hasMany(models.Food, { foreignKey: 'restaurant_id' });
  };

  return Restaurants;
}
