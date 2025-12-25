const { Router } = require("express");
const booking = Router();
const bookingController = require("../controllers/booking.controller");

/**
 * @swagger
 * tags:
 *   name: Bookings
 *   description: Booking boshqarish uchun API endpointlari
 */

/**
 * @swagger
 * /booking/register:
 *   post:
 *     summary: Yangi booking yaratish
 *     tags: [Bookings]
 *     description: Booking yaratish (PostgreSQL)
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - cart_id
 *               - payment_method_id
 *               - delivery_method_id
 *               - status_id
 *             properties:
 *               cart_id:
 *                 type: integer
 *               payment_method_id:
 *                 type: integer
 *               delivery_method_id:
 *                 type: integer
 *                 example: 2
 *               discount_coupon_id:
 *                 type: integer
 *                 nullable: true
 *                 example: 5
 *               status_id:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Booking muvaffaqiyatli yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       500:
 *         description: Ichki server xatosi
 */
booking.post("/register", bookingController.createBooking);

/**
 * @swagger
 * /booking/getAll:
 *   get:
 *     summary: Barcha bookinglarni olish
 *     tags: [Bookings]
 *     description: Bookinglar ro‘yxati
 *     responses:
 *       200:
 *         description: Bookinglar muvaffaqiyatli qaytarildi
 *       500:
 *         description: Ichki server xatosi
 */
booking.get("/getAll", bookingController.getBookings);

/**
 * @swagger
 * /booking/getById/{id}:
 *   get:
 *     summary: ID bo‘yicha booking olish
 *     tags: [Bookings]
 *     description: Bookingni ID orqali qidirish
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Booking ID
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Booking topildi
 *       404:
 *         description: Booking topilmadi
 *       500:
 *         description: Ichki server xatosi
 */
booking.get("/getById/:id", bookingController.getBookingById);

/**
 * @swagger
 * /booking/search:
 *   get:
 *     summary: Booking qidirish
 *     tags: [Bookings]
 *     description: cart_id yoki status_id orqali qidirish
 *     parameters:
 *       - in: query
 *         name: cart_id
 *         required: false
 *         schema:
 *           type: integer
 *       - in: query
 *         name: status_id
 *         required: false
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Qidiruv natijalari
 *       400:
 *         description: Qidiruv parametri berilmadi
 *       500:
 *         description: Ichki server xatosi
 */

booking.get("/search", bookingController.searchBooking);

/**
 * @swagger
 * /booking/update/{id}:
 *   put:
 *     summary: Bookingni yangilash
 *     tags: [Bookings]
 *     description: Booking ma'lumotlarini o'zgartirish
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Booking ID
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               payment_method_id:
 *                 type: integer
 *               delivery_method_id:
 *                 type: integer
 *               discount_coupon_id:
 *                 type: integer
 *                 nullable: true
 *               status_id:
 *                 type: integer
 *               fineshed:
 *                 type: string
 *                 format: date-time
 *     responses:
 *       200:
 *         description: Booking yangilandi
 *       400:
 *         description: Noto‘g‘ri ma’lumot
 *       404:
 *         description: Booking topilmadi
 *       500:
 *         description: Ichki server xatosi
 */
booking.put("/update/:id", bookingController.updateBooking);

/**
 * @swagger
 * /booking/delete/{id}:
 *   delete:
 *     summary: Bookingni o‘chirish
 *     tags: [Bookings]
 *     description: Bookingni ID orqali o‘chirish
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: O‘chiriladigan booking ID
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Booking o‘chirildi
 *       404:
 *         description: Booking topilmadi
 *       500:
 *         description: Ichki server xatosi
 */
booking.delete("/delete/:id", bookingController.deleteBooking);

module.exports = { booking };
