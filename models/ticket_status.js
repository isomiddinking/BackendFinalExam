module.exports = (sequelize, DataTypes) => {
  const TicketStatus = sequelize.define("TicketStatus", {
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

     TicketStatus.associate = (models) => {
    TicketStatus.hasMany(models.Tickets, {
      foreignKey: "status_id",
      as: "ticket_status_Ticket",
    });
  };
  return TicketStatus;
};
