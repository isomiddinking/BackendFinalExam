module.exports = (sequelize, DataTypes) => {
  const Seat = sequelize.define("Seat", {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
    },
    sector: {
      type: DataTypes.SMALLINT,
      allowNull: false,
    },
    row_number: {
      type: DataTypes.SMALLINT,
      allowNull: false,
    },
    number: {
      type: DataTypes.SMALLINT,
      allowNull: false,
    },
    venue_id: {
      type: DataTypes.BIGINT,
      allowNull: false,
    },
    seat_type_id: {
      type: DataTypes.SMALLINT,
      allowNull: false,
    },

    location_in_schema: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  });

  Seat.associate = (models) => {
    Seat.hasMany(models.Tickets, {
      foreignKey: "seat_id",
      as: "seat_ticket",
    });

    Seat.belongsTo(models.Venue, {
      foreignKey: "venue_id",
      as: "venue",
    });
      Seat.belongsTo(models.SeatTypes, {
      foreignKey: "seat_type_id",
      as: "seat_type",
    });
  };

  return Seat;
};
