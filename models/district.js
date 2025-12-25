module.exports = (sequelize, DataTypes) => {
  const District = sequelize.define("District", {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    regionId: {
      type: DataTypes.BIGINT,
      allowNull: false,
    },
  });

  District.associate = (models) => {
    District.hasMany(models.Venue, {
      foreignKey: "districtId",
      as: "district_vanue",
    });
    District.belongsTo(models.Region, {
      foreignKey: "regionId",
      as: "region",
    });
  };

  return District;
};
