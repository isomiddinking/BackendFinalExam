module.exports = (sequelize, DataTypes) => {
  const HumanCategory = sequelize.define("HumanCategory", {
    id: {
      type: DataTypes.BIGINT,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    start_age: {
      type: DataTypes.SMALLINT,
      allowNull: false,
    },
    finish_age: {
      type: DataTypes.SMALLINT,
      allowNull: false,
    },
    gender: {
      type: DataTypes.ENUM("male", "female"),
      allowNull: false,
    },
  });

  HumanCategory.associate = (models) => {
    HumanCategory.hasMany(models.Event, {
      foreignKey: "human_category_id",
      as: "humenCategory_event",
    });
  };

  return HumanCategory;
};
