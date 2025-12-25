const bcrypt = require("bcryptjs");

module.exports = (sequelize, DataTypes) => {
  const Customer = sequelize.define(
    "Customer",
    {
      id: {
        type: DataTypes.BIGINT,
        autoIncrement: true,
        primaryKey: true,
      },
      first_name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      last_name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      phone: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
      },
      hashed_password: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      email: {
        type: DataTypes.STRING,
        allowNull: true,
        validate: { isEmail: true },
      },
      birth_date: {
        type: DataTypes.DATEONLY,
      },
      gender: {
        type: DataTypes.SMALLINT,
      },
      lang_id: {
        type: DataTypes.SMALLINT,
      },
      hashed_refresh_token: {
        type: DataTypes.STRING,
      },
    },
    {
      tableName: "customer",
    }
  );

  Customer.beforeSave(async (customer, options) => {
    if (customer.changed("hashed_password")) {
      customer.hashed_password = await bcrypt.hash(
        customer.hashed_password,
        10
      );
    }
  });

  Customer.associate = (models) => {
    Customer.hasMany(models.CustomerAddresses, {
      foreignKey: "customer_id",
      as: "customer_address_customer",
    });
    Customer.hasMany(models.CustomerCard, {
      foreignKey: "customer_id",
      as: "customer_card_customer",
    });
    Customer.hasMany(models.Carts, {
      foreignKey: "customer_id",
      as: "cart_customer",
    });
  };

  return Customer;
};
