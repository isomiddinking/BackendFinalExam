module.exports = (sequelize, DataTypes) => {
  const Event = sequelize.define("Event", {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    photo: {
      type: DataTypes.STRING,
    },
    start_date: {
      type: DataTypes.DATEONLY,
    },
    start_time: {
      type: DataTypes.TIME,
    },
    finish_date: {
      type: DataTypes.DATEONLY,
    },
    finish_time: {
      type: DataTypes.TIME,
    },
    info: {
      type: DataTypes.TEXT,
    },
    event_type_id: {
      type: DataTypes.BIGINT,
      allowNull: false,
    },
    human_category_id: {
      type: DataTypes.BIGINT,
      allowNull: false,
    },
    venue_id: {
      type: DataTypes.BIGINT,
      allowNull: false,
    },
    lang_id: {
      type: DataTypes.SMALLINT,
      allowNull: false,
    },
    release_date: {
      type: DataTypes.DATEONLY,
    },
  });

  Event.associate = (models) => {
    Event.hasMany(models.Tickets, {
      foreignKey: "event_id",
      as: "event_ticket",
    });
    Event.belongsTo(models.Venue, {
      foreignKey: "venue_id",
      as: "venue",
    });
    Event.belongsTo(models.EventType, {
      foreignKey: "event_type_id",
      as: "event_Type",
    });
    Event.belongsTo(models.HumanCategory, {
      foreignKey: "human_category_id",
      as: "human",
    });
    Event.belongsTo(models.Lang, {
      foreignKey: "lang_id",
      as: "lang",
    });
  };

  return Event;
};
