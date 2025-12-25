module.exports = (sequelize, DataTypes) => {
  const CustomerAddress = sequelize.define("CustomerAddress", {
    id: { type: DataTypes.BIGINT, autoIncrement: true, primaryKey: true },
    customer_id: { type: DataTypes.BIGINT, allowNull: false },
    name: { type: DataTypes.STRING, allowNull: false },
    region_id: { type: DataTypes.SMALLINT, allowNull: false },
    district_id: { type: DataTypes.SMALLINT, allowNull: false },
    street: { type: DataTypes.STRING, allowNull: false },
    house: { type: DataTypes.STRING, allowNull: false },
    flat: { type: DataTypes.SMALLINT, allowNull: true },
    location: { type: DataTypes.STRING, allowNull: true },
    post_index: { type: DataTypes.STRING, allowNull: true },
    info: { type: DataTypes.TEXT, allowNull: true },
  });

  CustomerAddress.associate = (models) => {
    CustomerAddress.belongsTo(models.Customer, {
      foreignKey: "customer_id",
      as: "customer",
    });
  };

  return CustomerAddress;
};
