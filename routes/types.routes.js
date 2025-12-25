const { Router } = require('express');
const types = Router();
const ticketStatusController = require('../controllers/types.controller');

/**
 * @swagger
 * tags:
 *   name: types
 *   description: types boshqarish uchun API endpointlari
 */

/**
 * @swagger
 * /types/register:
 *   post:
 *     summary: Yangi mijozni ro'yxatdan o'tkazish
 *     tags: [types]
 *     description: types yaratish (PostgreSQL)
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
 *         description: types muvaffaqiyatli yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       409:
 *         description: Bu telefon allaqachon mavjud
 *       500:
 *         description: Ichki server xatosi
 */
types.post("/register", ticketStatusController.createTypes);


/**
 * @swagger
 * /types/getAll:
 *   get:
 *     summary: Barcha mijozlarni olish
 *     tags: [types]
 *     description: Barcha mijozlar ro‘yxati
 *     responses:
 *       200:
 *         description: Mijozlar ro‘yxati muvaffaqiyatli qaytarildi
 *       500:
 *         description: Ichki server xatosi
 */
types.get("/getAll", ticketStatusController.getTypess);

/**
 * @swagger
 * /types/getById/{id}:
 *   get:
 *     summary: ID bo‘yicha bitta mijozni olish
 *     tags: [types]
 *     description: Mijozni ID orqali qidirish
 *     parameters:
 *       - in: path
 *         name: id
 *         description: types ID
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: types topildi
 *       404:
 *         description: types topilmadi
 *       500:
 *         description: Ichki server xatosi
 */
types.get("/getById/:id", ticketStatusController.getTypesById);

/**
 * @swagger
 * /types/search:
 *   get:
 *     summary: Mijozni qidirish
 *     tags: [types]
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
 *         description: types topilmadi
 *       500:
 *         description: Ichki server xatosi
 */
types.get("/search", ticketStatusController.searchTypes);

/**
 * @swagger
 * /types/update/{id}:
 *   put:
 *     summary: Mijozni yangilash
 *     tags: [types]
 *     description: types ma'lumotlarini o'zgartirish
 *     parameters:
 *       - in: path
 *         name: id
 *         description: types ID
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
 *         description: types yangilandi
 *       400:
 *         description: Noto'g'ri ma'lumot
 *       409:
 *         description: Bu telefon allaqachon boshqa types tomonidan ishlatilmoqda
 *       500:
 *         description: Ichki server xatosi
 */
types.put("/update/:id", ticketStatusController.updateTypes);

/**
 * @swagger
 * /types/delete/{id}:
 *   delete:
 *     summary: Mijozni o‘chirish
 *     tags: [types]
 *     description: ID orqali mijozni o‘chirish
 *     parameters:
 *       - in: path
 *         name: id
 *         description: O‘chiriladigan types ID
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: types o‘chirildi
 *       404:
 *         description: types topilmadi
 *       500:
 *         description: Ichki server xatosi
 */
types.delete("/delete/:id", ticketStatusController.deleteTypes);

module.exports = { types };
