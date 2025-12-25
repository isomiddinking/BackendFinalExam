module.exports = (sequelize, DataTypes) => {
  const Ticket = sequelize.define("Ticket", {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
    },
    event_id: {
      type: DataTypes.BIGINT,
      allowNull: false,
    },
    seat_id: {
      type: DataTypes.BIGINT,
      allowNull: false,
    },
    price: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
    service_fee: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
    status_id: {
      type: DataTypes.SMALLINT,
      allowNull: false,
    },
    ticket_type: {
      type: DataTypes.SMALLINT,
      allowNull: false,
    },
  });

  Ticket.associate = (models) => {
    Ticket.belongsTo(models.Event, {
      foreignKey: "event_id",
      as: "event",
    });
    Ticket.belongsTo(models.Seat, {
      foreignKey: "seat_id",
      as: "seat",
    });
    Ticket.belongsTo(models.TicketStatuses, {
      foreignKey: "status_id",
      as: "status",
    });
      Ticket.hasMany(models.CartItems , {
      foreignKey: "ticket_id",
      as: "ticket_cartItem",
    });
  };

  return Ticket;
};
