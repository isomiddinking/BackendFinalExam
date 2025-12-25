const Sequelize = require("sequelize");
const sequelize = require("../config/database");

const db = {};

// Models
db.Admin = require("./admin")(sequelize, Sequelize.DataTypes);
db.CustomerAddresses = require("./customer_address")(sequelize, Sequelize.DataTypes);
db.CustomerCard = require("./customer_card")(sequelize, Sequelize.DataTypes);
db.Customer = require("./customer")(sequelize, Sequelize.DataTypes);
db.DeliveryMethods = require("./delivery_method")(sequelize, Sequelize.DataTypes);
db.PaymentMethods = require("./payment_method")(sequelize, Sequelize.DataTypes);
db.Bookings = require("./booking")(sequelize, Sequelize.DataTypes);
db.Carts = require("./cart")(sequelize, Sequelize.DataTypes);
db.CartItems = require("./cart_item")(sequelize, Sequelize.DataTypes);
db.Tickets = require("./ticket")(sequelize, Sequelize.DataTypes);
db.TicketStatuses = require("./ticket_status")(sequelize, Sequelize.DataTypes);
db.SeatTypes = require("./seat_type")(sequelize, Sequelize.DataTypes);
db.Seat = require("./seat")(sequelize, Sequelize.DataTypes);
db.Event = require("./event")(sequelize, Sequelize.DataTypes);
db.EventType = require("./event_type")(sequelize, Sequelize.DataTypes);
db.HumanCategory = require("./human_category")(sequelize, Sequelize.DataTypes);
db.Venue = require("./vanue")(sequelize, Sequelize.DataTypes);
db.VenuePhoto = require("./vanue_photo")(sequelize, Sequelize.DataTypes);
db.VenueTypes = require("./vanue_types")(sequelize, Sequelize.DataTypes);
db.District = require("./district")(sequelize, Sequelize.DataTypes);
db.Region = require("./region")(sequelize, Sequelize.DataTypes);
db.Lang = require("./lang")(sequelize, Sequelize.DataTypes);
db.Types = require("./types")(sequelize, Sequelize.DataTypes);

// Associate chaqirish
Object.keys(db).forEach((modelName) => {
  if (db[modelName].associate) {
    db[modelName].associate(db);
  }
});

db.sequelize = sequelize;
db.Sequelize = Sequelize;

module.exports = db;
