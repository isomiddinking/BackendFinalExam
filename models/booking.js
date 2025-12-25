module.exports = (sequelize, DataTypes) => {
  const Booking = sequelize.define("Booking", {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
    },
    cart_id: {
      type: DataTypes.BIGINT,
      allowNull: false,
    },
    createdAt: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
    },
    fineshed: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    payment_method_id: {
      type: DataTypes.SMALLINT,
      allowNull: false,
    },
    delivery_method_id: {
      type: DataTypes.SMALLINT,
      allowNull: false,
    },
    discount_coupon_id: {
      type: DataTypes.BIGINT,
      allowNull: true,
    },
    status_id: {
      type: DataTypes.SMALLINT,
      allowNull: false,
    },
  });

  Booking.associate = (models) => {
    Booking.belongsTo(models.Carts, {
      foreignKey: "cart_id",
      as: "cart",
    });
    Booking.belongsTo(models.PaymentMethods, {
      foreignKey: "payment_method_id",
      as: "payment",
    });
    Booking.belongsTo(models.DeliveryMethods, {
      foreignKey: "delivery_method_id",
      as: "delivery",
    });
  };

  return Booking;
};
