const { Router } = require('express');
const paymentMethod = Router();
const customersController = require('../controllers/paymentMethod.controller');

/**
 * @swagger
 * tags:
 *   name: PaymentMethods
 *   description: PaymentMethod boshqarish uchun API endpointlari
 */

/**
 * @swagger
 * /paymentMethod/register:
 *   post:
 *     summary: Yangi mijozni ro'yxatdan o'tkazish
 *     tags: [PaymentMethods]
 *     description: PaymentMethod yaratish (PostgreSQL)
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
 *         description: payment muvaffaqiyatli yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       409:
 *         description: Bu telefon allaqachon mavjud
 *       500:
 *         description: Ichki server xatosi
 */
paymentMethod.post("/register", customersController.createPaymentMethod);


/**
 * @swagger
 * /paymentMethod/getAll:
 *   get:
 *     summary: Barcha mijozlarni olish
 *     tags: [PaymentMethods]
 *     description: Barcha mijozlar ro‘yxati
 *     responses:
 *       200:
 *         description: Mijozlar ro‘yxati muvaffaqiyatli qaytarildi
 *       500:
 *         description: Ichki server xatosi
 */
paymentMethod.get("/getAll", customersController.getPaymentMethods);

/**
 * @swagger
 * /paymentMethod/getById/{id}:
 *   get:
 *     summary: ID bo‘yicha bitta mijozni olish
 *     tags: [PaymentMethods]
 *     description: Mijozni ID orqali qidirish
 *     parameters:
 *       - in: path
 *         name: id
 *         description: payment ID
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: payment topildi
 *       404:
 *         description: payment topilmadi
 *       500:
 *         description: Ichki server xatosi
 */
paymentMethod.get("/getById/:id", customersController.getPaymentMethodById);

/**
 * @swagger
 * /paymentMethod/search:
 *   get:
 *     summary: Mijozni qidirish
 *     tags: [PaymentMethods]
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
 *         description: payment topilmadi
 *       500:
 *         description: Ichki server xatosi
 */
paymentMethod.get("/search", customersController.searchPaymentMethod);

/**
 * @swagger
 * /paymentMethod/update/{id}:
 *   put:
 *     summary: Mijozni yangilash
 *     tags: [PaymentMethods]
 *     description: payment ma'lumotlarini o'zgartirish
 *     parameters:
 *       - in: path
 *         name: id
 *         description: payment ID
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
 *         description: payment yangilandi
 *       400:
 *         description: Noto'g'ri ma'lumot
 *       409:
 *         description: Bu telefon allaqachon boshqa payment tomonidan ishlatilmoqda
 *       500:
 *         description: Ichki server xatosi
 */
paymentMethod.put("/update/:id", customersController.updatePaymentMethod);

/**
 * @swagger
 * /paymentMethod/delete/{id}:
 *   delete:
 *     summary: Mijozni o‘chirish
 *     tags: [PaymentMethods]
 *     description: ID orqali mijozni o‘chirish
 *     parameters:
 *       - in: path
 *         name: id
 *         description: O‘chiriladigan payment ID
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: payment o‘chirildi
 *       404:
 *         description: payment topilmadi
 *       500:
 *         description: Ichki server xatosi
 */
paymentMethod.delete("/delete/:id", customersController.deletePaymentMethod);

module.exports = { paymentMethod };
