module.exports = (sequelize, DataTypes) => {
  const Region = sequelize.define("Region", {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
  });

  Region.associate = (models) => {
    Region.hasMany(models.Venue, {
      foreignKey: "regionId",
      as: "region_vanue",
    });
    Region.hasMany(models.District, {
      foreignKey: "regionId",
      as: "region_disctrict",
    });
  };

  return Region;
};
