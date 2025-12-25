const { Router } = require("express");
const seat = Router();
const seatController = require("../controllers/seat.controller");

/**
 * @swagger
 * tags:
 *   name: Seats
 *   description: Seat (o‘rindiq) boshqarish uchun API endpointlari
 */

/**
 * @swagger
 * /seat/register:
 *   post:
 *     summary: Yangi seat yaratish
 *     tags: [Seats]
 *     description: Seat yaratish (PostgreSQL)
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - sector
 *               - row_number
 *               - number
 *               - venue_id
 *               - seat_type_id
 *             properties:
 *               sector:
 *                 type: integer
 *               row_number:
 *                 type: integer
 *               number:
 *                 type: integer
 *               venue_id:
 *                 type: integer
 *               seat_type_id:
 *                 type: integer
 *               location_in_schema:
 *                 type: string
 *     responses:
 *       201:
 *         description: Seat muvaffaqiyatli yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       409:
 *         description: Bu seat allaqachon mavjud
 *       500:
 *         description: Ichki server xatosi
 */
seat.post("/register", seatController.createSeat);

/**
 * @swagger
 * /seat/getAll:
 *   get:
 *     summary: Barcha seatlarni olish
 *     tags: [Seats]
 *     description: Seatlar ro‘yxati
 *     responses:
 *       200:
 *         description: Seatlar muvaffaqiyatli qaytarildi
 *       500:
 *         description: Ichki server xatosi
 */
seat.get("/getAll", seatController.getSeats);

/**
 * @swagger
 * /seat/getById/{id}:
 *   get:
 *     summary: ID bo‘yicha seat olish
 *     tags: [Seats]
 *     description: Seatni ID orqali qidirish
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Seat ID
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Seat topildi
 *       404:
 *         description: Seat topilmadi
 *       500:
 *         description: Ichki server xatosi
 */
seat.get("/getById/:id", seatController.getSeatById);

/**
 * @swagger
 * /seat/search:
 *   get:
 *     summary: Seat qidirish
 *     tags: [Seats]
 *     description: venue_id, sector yoki seat_type_id orqali qidirish
 *     parameters:
 *       - in: query
 *         name: venue_id
 *         required: false
 *         schema:
 *           type: integer
 *       - in: query
 *         name: sector
 *         required: false
 *         schema:
 *           type: integer
 *       - in: query
 *         name: seat_type_id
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
seat.get("/search", seatController.searchSeat);

/**
 * @swagger
 * /seat/update/{id}:
 *   put:
 *     summary: Seatni yangilash
 *     tags: [Seats]
 *     description: Seat ma'lumotlarini o‘zgartirish
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Seat ID
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               sector:
 *                 type: integer
 *               row_number:
 *                 type: integer
 *               number:
 *                 type: integer
 *               seat_type_id:
 *                 type: integer
 *               location_in_schema:
 *                 type: string
 *     responses:
 *       200:
 *         description: Seat yangilandi
 *       400:
 *         description: Noto‘g‘ri ma’lumot
 *       404:
 *         description: Seat topilmadi
 *       500:
 *         description: Ichki server xatosi
 */
seat.put("/update/:id", seatController.updateSeat);

/**
 * @swagger
 * /seat/delete/{id}:
 *   delete:
 *     summary: Seatni o‘chirish
 *     tags: [Seats]
 *     description: Seatni ID orqali o‘chirish
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: O‘chiriladigan seat ID
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Seat o‘chirildi
 *       404:
 *         description: Seat topilmadi
 *       500:
 *         description: Ichki server xatosi
 */
seat.delete("/delete/:id", seatController.deleteSeat);

module.exports = { seat };
