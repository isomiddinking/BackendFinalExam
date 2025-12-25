module.exports = (sequelize, DataTypes) => {
  const CartItem = sequelize.define("CartItem", {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
    },
    ticket_id: {
      type: DataTypes.BIGINT,
      allowNull: false,
    },
    cart_id: {
      type: DataTypes.BIGINT,
      allowNull: false,
    },
  });

     CartItem.associate = (models) => {
    CartItem.belongsTo(models.Tickets, {
      foreignKey: "ticket_id",
      as: "ticket",
    });
       CartItem.belongsTo(models.Carts, {
      foreignKey: "cart_id",
      as: "cart",
    });
  };

  return CartItem;
};