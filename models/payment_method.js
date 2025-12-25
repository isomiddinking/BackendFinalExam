module.exports = (sequelize, DataTypes) => {
  const PaymentMethod = sequelize.define("PaymentMethod", {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  });

    PaymentMethod.associate = (models) => {
    PaymentMethod.hasMany(models.Bookings, {
      foreignKey: "payment_method_id",
      as: "payment_booking",
    });
  };
  
  return PaymentMethod;
};
