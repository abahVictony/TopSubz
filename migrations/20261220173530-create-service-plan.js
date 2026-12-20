'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('ServicePlans', {
      id: {
        allowNull: false,
        primaryKey: true,
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
      },
      serviceType: {
        type: Sequelize.ENUM('data', 'cable', 'electricity'),
        allowNull: false,
      },
      networkOrProvider: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      planName: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      providerPlanCode: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      costPrice: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: false,
      },
      sellingPrice: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: false,
      },
      isActive: {
        type: Sequelize.BOOLEAN,
        allowNull: false,
        defaultValue: true,
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE,
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE,
      },
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('ServicePlans');
  },
};
