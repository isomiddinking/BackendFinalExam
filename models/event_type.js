module.exports = (sequelize, DataTypes) => {
  const EventType = sequelize.define("EventType", {
    id: {
      type: DataTypes.SMALLINT,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true, 
    },
  });

    EventType.associate = (models) => {
    EventType.hasMany(models.Event, {
      foreignKey: "event_type_id",
      as: "evenTyeps_event",
    });
  };

  return EventType;
};