'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('Orders', [
      {
        user_id: 1,
        restaurant_id: 1,
        total_price: 895,
        status: 'выдан',
        createdAt: new Date('2024-01-15T12:30:00'),
        updatedAt: new Date('2024-01-15T13:20:00')
      },
      {
        user_id: 2,
        restaurant_id: 2,
        total_price: 1395,
        status: 'создан',
        createdAt: new Date('2024-01-15T18:45:00'),
        updatedAt: new Date('2024-01-15T19:15:00')
      },
      {
        user_id: 3,
        restaurant_id: 3,
        total_price: 900,
        status: 'создан',
        createdAt: new Date('2024-01-15T19:30:00'),
        updatedAt: new Date('2024-01-15T19:35:00')
      },
      {
        user_id: 1,
        restaurant_id: 4,
        total_price: 1420,
        status: 'выдан',
        createdAt: new Date('2024-01-14T20:15:00'),
        updatedAt: new Date('2024-01-14T21:05:00')
      },
      {
        user_id: 4,
        restaurant_id: 5,
        total_price: 920,
        status: 'отменён',
        createdAt: new Date('2024-01-15T13:20:00'),
        updatedAt: new Date('2024-01-15T14:00:00')
      },
      {
        user_id: 5,
        restaurant_id: 6,
        total_price: 1460,
        status: 'создан',
        createdAt: new Date('2024-01-15T20:10:00'),
        updatedAt: new Date('2024-01-15T20:10:00')
      },
      {
        user_id: 2,
        restaurant_id: 1,
        total_price: 750,
        status: 'выдан',
        createdAt: new Date('2024-01-14T19:45:00'),
        updatedAt: new Date('2024-01-14T20:30:00')
      },
      {
        user_id: 3,
        restaurant_id: 2,
        total_price: 1000,
        status: 'отменён',
        createdAt: new Date('2024-01-14T21:00:00'),
        updatedAt: new Date('2024-01-14T21:30:00')
      }
    ], {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Orders', null, {});
  }
};