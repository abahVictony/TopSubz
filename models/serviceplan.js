'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class ServicePlan extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here

      ServicePlan.hasMany(models.BillOrder, {
        foreignKey: 'planId',
        as: 'orders',
      });
    }
  }
  ServicePlan.init({
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
        allowNull: false,
      },
      serviceType: {
        type: DataTypes.ENUM('data', 'cable', 'electricity'),
        allowNull: false,
      },
      networkOrProvider: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      planName: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      providerPlanCode: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      costPrice: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
      },
      sellingPrice: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
      },
      isActive: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true,
      },
    },
    {
      sequelize,
      modelName: 'ServicePlan',
      tableName: 'ServicePlans',
      timestamps: true,
    }
  );

  return ServicePlan;
};
