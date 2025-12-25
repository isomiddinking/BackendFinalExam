module.exports = (sequelize, DataTypes) => {
  const Venue = sequelize.define("Venue", {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    address: {
      type: DataTypes.STRING,
    },
    location: {
      type: DataTypes.STRING,
    },
    site: {
      type: DataTypes.STRING,
    },
    phone: {
      type: DataTypes.STRING,
    },
    schema: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    regionId: {
      type: DataTypes.SMALLINT,
    },
    districtId: {
      type: DataTypes.SMALLINT,
    },
  });

  Venue.associate = (models) => {
    Venue.hasMany(models.Seat, {
      foreignKey: "venue_id",
      as: "venue_seat",
    });
    Venue.hasMany(models.Event, {
      foreignKey: "venue_id",
      as: "venue_event",
    });
    Venue.hasMany(models.VenueTypes, {
      foreignKey: "venueId",
      as: "venue_VenueTypes",
    });
    Venue.hasMany(models.VenuePhoto, {
      foreignKey: "venueId",
      as: "venue_VenuePhoto",
    });
    Venue.belongsTo(models.Region, {
      foreignKey: "regionId",
      as: "region",
    });
    Venue.belongsTo(models.District, {
      foreignKey: "districtId",
      as: "district",
    });
  };

  return Venue;
};
