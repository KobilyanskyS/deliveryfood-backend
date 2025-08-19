'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    const users = [];

    for (let i = 1; i <= 5; i++) {
      users.push({
        name: `test${i}@mail.co`,
        password: '12345',
        otp_code: null,
        address: null,
        refresh_token: null,
        createdAt: new Date(),
        updatedAt: new Date()
      });
    }

    await queryInterface.bulkInsert('Users', users, {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Users', {
      name: { [Sequelize.Op.like]: 'test%' }
    }, {});
  }
};