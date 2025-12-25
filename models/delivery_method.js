module.exports = (sequelize, DataTypes) => {
  const DeliveryMethod = sequelize.define("DeliveryMethod", {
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

  DeliveryMethod.associate = (models) => {
    DeliveryMethod.hasMany(models.Bookings, {
      foreignKey: "delivery_method_id",
      as: "delivery_booking",
    });
  };

  return DeliveryMethod;
};
