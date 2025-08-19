'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    const now = new Date();
    await queryInterface.bulkInsert('OrderItems', [      
      // Заказ 1 (ресторан 1)
      {
        order_id: 1, 
        food_id: 1, 
        quantity: 2,
        createdAt: now,
        updatedAt: now
      },
      { 
        order_id: 1, 
        food_id: 2, 
        quantity: 1,
        createdAt: now,
        updatedAt: now
      },

      // Заказ 2 (ресторан 2)
      { 
        order_id: 2, 
        food_id: 7, 
        quantity: 3,
        createdAt: now,
        updatedAt: now
      },
      { 
        order_id: 2, 
        food_id: 8, 
        quantity: 1,
        createdAt: now,
        updatedAt: now
      },
      { 
        order_id: 2, 
        food_id: 9, 
        quantity: 1,
        createdAt: now,
        updatedAt: now
      },

      // Заказ 3 (ресторан 3)
      { 
        order_id: 3, 
        food_id: 13, 
        quantity: 1,
        createdAt: now,
        updatedAt: now
      },
      { 
        order_id: 3, 
        food_id: 14, 
        quantity: 1,
        createdAt: now,
        updatedAt: now
      },

      // Заказ 4 (ресторан 4)
      { 
        order_id: 4, 
        food_id: 19, 
        quantity: 2,
        createdAt: now,
        updatedAt: now
      },
      { 
        order_id: 4, 
        food_id: 20, 
        quantity: 1,
        createdAt: now,
        updatedAt: now
      },

      // Заказ 5 (ресторан 5)
      { 
        order_id: 5, 
        food_id: 25, 
        quantity: 1,
        createdAt: now,
        updatedAt: now
      },
      { 
        order_id: 5, 
        food_id: 26, 
        quantity: 2,
        createdAt: now,
        updatedAt: now
      },

      // Заказ 6 (ресторан 6)
      { 
        order_id: 6, 
        food_id: 31, 
        quantity: 1,
        createdAt: now,
        updatedAt: now
      },
      { 
        order_id: 6, 
        food_id: 32, 
        quantity: 1,
        createdAt: now,
        updatedAt: now
      },
      { 
        order_id: 6, 
        food_id: 33, 
        quantity: 1,
        createdAt: now,
        updatedAt: now
      },

      // Заказ 7 (ресторан 1)
      { 
        order_id: 7, 
        food_id: 3, 
        quantity: 1,
        createdAt: now,
        updatedAt: now
      },
      { 
        order_id: 7, 
        food_id: 4, 
        quantity: 1,
        createdAt: now,
        updatedAt: now
      },
      { 
        order_id: 7, 
        food_id: 5, 
        quantity: 1,
        createdAt: now,
        updatedAt: now
      },

      // Заказ 8 (ресторан 2)
      { 
        order_id: 8, 
        food_id: 10, 
        quantity: 2,
        createdAt: now,
        updatedAt: now
      },
      { 
        order_id: 8, 
        food_id: 11, 
        quantity: 2,
        createdAt: now,
        updatedAt: now
      }
    ], {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('OrderItems', null, {});
  }
};