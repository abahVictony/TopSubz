'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class BillOrder extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here

      BillOrder.belongsTo(models.User, {
        foreignKey: 'userId',
        as: 'user',
      });
      BillOrder.belongsTo(models.ServicePlan, {
        foreignKey: 'planId',
        as: 'plan',
      });
    }
  }
  BillOrder.init({
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
        allowNull: false,
      },
      userId: {
        type: DataTypes.UUID,
        allowNull: false,
      },
      planId: {
        type: DataTypes.UUID,
        allowNull: true,
      },
      reference: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
      },
      providerReference: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      serviceType: {
        type: DataTypes.ENUM('airtime', 'data', 'cable', 'electricity'),
        allowNull: false,
      },
      networkOrProvider: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      recipient: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      amount: {
        type: DataTypes.DECIMAL(12, 2),
        allowNull: false,
      },
      token: {
        type: DataTypes.STRING,
        allowNull: true,
      },
      status: {
        type: DataTypes.ENUM('pending', 'success', 'failed'),
        allowNull: false,
        defaultValue: 'pending',
      },
    },
    {
      sequelize,
      modelName: 'BillOrder',
      tableName: 'BillOrders',
      timestamps: true,
    }
  );

  return BillOrder;
};