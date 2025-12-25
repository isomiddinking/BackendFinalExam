const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const setupSwagger = require("./swagger/swagger");
const sequelize = require("./config/database");

dotenv.config();

const app = express();
const PORT = process.env.PORT;

app.use(express.json());
app.use(cors({ origin: "*" }));

setupSwagger(app);

// Routes
const {admin} = require("./routes/admin.routes");
app.use("/admin", admin);

// Customer Address Routes
const { customerAddress } = require("./routes/customerAddress.routes");
app.use("/customer-address", customerAddress);

// customer card routes
const {customerCardRouter} = require('./routes/customerCard.routes')
app.use('/customer-card', customerCardRouter)

// customer
const {customer} = require('./routes/customer.routes')
app.use('/customer', customer)

// paymentMethod
const {paymentMethod} = require('./routes/paymentMethod.routes')
app.use('/paymentMethod',paymentMethod)

// deliveryMethod
const {deliveryMethod} = require("./routes/deliveryMethod.routes")
app.use('/deliveryMethod', deliveryMethod)

// booking
const {booking} = require("./routes/booking.routes")
app.use('/booking',booking)

// cart
const {cart} = require("./routes/cart.routes")
app.use('/cart',cart)

// cartItem
const {cartItem} = require('./routes/cartItem.routes')
app.use("/cartItem",cartItem)

// ticketStatus
const {ticketStatus} = require('./routes/ticketStatus.routes')
app.use("/ticketStatus",ticketStatus)

// ticket
const {ticket} = require('./routes/ticket.routes')
app.use("/ticket", ticket)

// seatTypes
const {seatTypes} = require('./routes/seatTypes.routes')
app.use('/seatTypes',seatTypes)

// seat
const {seat} = require('./routes/seat.routes')
app.use('/seat',seat)

// eventRouter
const {eventRouter} = require('./routes/event.routes')
app.use('/event',eventRouter)

// eventTypeRouter
const {eventTypeRouter} = require('./routes/eventTypes.routes')
app.use('/eventType', eventTypeRouter)

// humanCategoryRouter
const {humanCategoryRouter} = require('./routes/humanCategory.routes')
app.use('/humanCategory',humanCategoryRouter)

// langRouter 
const{langRouter} = require('./routes/lang.routes')
app.use('/lang',langRouter)

//venueRouter
const {venueRouter} = require('./routes/vanue.routes')
app.use('/venue',venueRouter)

// districtRouter
const {districtRouter} = require('./routes/district.routes')
app.use('/district',districtRouter)

// region
const {region} = require('./routes/region.routes')
app.use('/region',region)

// venuePhotoRouter
const {venuePhotoRouter} = require('./routes/venuePhoto.routes')
app.use('/venuePhoto',venuePhotoRouter)

// venueTypesRouter
const {venueTypesRouter} = require('./routes/vanueType.routes')
app.use("/venueTypes", venueTypesRouter)

// types
const {types} = require('./routes/types.routes')
app.use('/types',types)

sequelize
  .sync()
  .then(() => {
    console.log("Bazaga Unaldi ✅");
    app.listen(PORT, () => {
      console.log(`Server ishlayotgan manzil http://localhost:${PORT} 🚀`);
    });
  })
  .catch((err) => console.error("Baza xatosi:", err));