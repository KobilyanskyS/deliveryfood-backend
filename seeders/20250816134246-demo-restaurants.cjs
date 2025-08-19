'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('Restaurants', [
      {
        name: 'Пицца плюс',
        raiting: 4.5,
        delivery_time: 50,
        img_src: 'PizzaPlus.jpg',
        amount_price: 900,
        category: 'Пицца',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: 'Тануки',
        raiting: 4.7,
        delivery_time: 30,
        img_src: 'second.jpg',
        amount_price: 600,
        category: 'Пицца и суши',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: 'Food Band',
        raiting: 4.2,
        delivery_time: 40,
        img_src: 'third.jpg',
        amount_price: 300,
        category: 'Пицца',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: 'Жадина-пицца',
        raiting: 3.8,
        delivery_time: 50,
        img_src: 'fourth.jpg',
        amount_price: 700,
        category: 'Пицца',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: 'Точка еды',
        raiting: 4.4,
        delivery_time: 70,
        img_src: 'fifth.jpg',
        amount_price: 300,
        category: 'Русская кухня',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        name: 'PizzaBurger',
        raiting: 4.8,
        delivery_time: 30,
        img_src: 'sixth.jpg',
        amount_price: 200,
        category: 'Пицца',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ], {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Restaurants', null, {});
  }
};