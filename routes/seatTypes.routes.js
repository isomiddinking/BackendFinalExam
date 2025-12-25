const { Router } = require('express');
const seatTypes = Router();
const seatTypesController = require('../controllers/seatTypes.controller');

/**
 * @swagger
 * tags:
 *   name: SeatTypes
 *   description: seatTypes boshqarish uchun API endpointlari
 */

/**
 * @swagger
 * /seatTypes/register:
 *   post:
 *     summary: Yangi mijozni ro'yxatdan o'tkazish
 *     tags: [SeatTypes]
 *     description: seatTypes yaratish (PostgreSQL)
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 description: name
 *     responses:
 *       201:
 *         description: seatTypes muvaffaqiyatli yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       409:
 *         description: Bu telefon allaqachon mavjud
 *       500:
 *         description: Ichki server xatosi
 */
seatTypes.post("/register", seatTypesController.createSeatTypes);


/**
 * @swagger
 * /seatTypes/getAll:
 *   get:
 *     summary: Barcha mijozlarni olish
 *     tags: [SeatTypes]
 *     description: Barcha mijozlar ro‘yxati
 *     responses:
 *       200:
 *         description: Mijozlar ro‘yxati muvaffaqiyatli qaytarildi
 *       500:
 *         description: Ichki server xatosi
 */
seatTypes.get("/getAll", seatTypesController.getSeatTypess);

/**
 * @swagger
 * /seatTypes/getById/{id}:
 *   get:
 *     summary: ID bo‘yicha bitta mijozni olish
 *     tags: [SeatTypes]
 *     description: Mijozni ID orqali qidirish
 *     parameters:
 *       - in: path
 *         name: id
 *         description: seatTypes ID
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: seatTypes topildi
 *       404:
 *         description: seatTypes topilmadi
 *       500:
 *         description: Ichki server xatosi
 */
seatTypes.get("/getById/:id", seatTypesController.getSeatTypesById);

/**
 * @swagger
 * /seatTypes/search:
 *   get:
 *     summary: Mijozni qidirish
 *     tags: [SeatTypes]
 *     description: name orqali qidiruv
 *     parameters:
 *       - in: query
 *         name: query
 *         description: Qidiruv uchun matn
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Qidiruv natijalari qaytarildi
 *       404:
 *         description: seatTypes topilmadi
 *       500:
 *         description: Ichki server xatosi
 */
seatTypes.get("/search", seatTypesController.searchSeatTypes);

/**
 * @swagger
 * /seatTypes/update/{id}:
 *   put:
 *     summary: Mijozni yangilash
 *     tags: [SeatTypes]
 *     description: seatTypes ma'lumotlarini o'zgartirish
 *     parameters:
 *       - in: path
 *         name: id
 *         description: seatTypes ID
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *     responses:
 *       200:
 *         description: seatTypes yangilandi
 *       400:
 *         description: Noto'g'ri ma'lumot
 *       409:
 *         description: Bu telefon allaqachon boshqa seatTypes tomonidan ishlatilmoqda
 *       500:
 *         description: Ichki server xatosi
 */
seatTypes.put("/update/:id", seatTypesController.updateSeatTypes);

/**
 * @swagger
 * /seatTypes/delete/{id}:
 *   delete:
 *     summary: Mijozni o‘chirish
 *     tags: [SeatTypes]
 *     description: ID orqali mijozni o‘chirish
 *     parameters:
 *       - in: path
 *         name: id
 *         description: O‘chiriladigan seatTypes ID
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: seatTypes o‘chirildi
 *       404:
 *         description: seatTypes topilmadi
 *       500:
 *         description: Ichki server xatosi
 */
seatTypes.delete("/delete/:id", seatTypesController.deleteSeatTypes);

module.exports = { seatTypes };
