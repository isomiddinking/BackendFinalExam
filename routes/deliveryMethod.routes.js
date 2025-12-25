const { Router } = require('express');
const deliveryMethod = Router();
const deliveryController = require('../controllers/deleveryMethod.controller');

/**
 * @swagger
 * tags:
 *   name: DeliveryMethods
 *   description: deliveryMethod boshqarish uchun API endpointlari
 */

/**
 * @swagger
 * /deliveryMethod/register:
 *   post:
 *     summary: Yangi mijozni ro'yxatdan o'tkazish
 *     tags: [DeliveryMethods]
 *     description: deliveryMethod yaratish (PostgreSQL)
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
 *         description: delivery muvaffaqiyatli yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       409:
 *         description: Bu telefon allaqachon mavjud
 *       500:
 *         description: Ichki server xatosi
 */
deliveryMethod.post("/register", deliveryController.createDeliveryMethod);


/**
 * @swagger
 * /deliveryMethod/getAll:
 *   get:
 *     summary: Barcha mijozlarni olish
 *     tags: [DeliveryMethods]
 *     description: Barcha mijozlar ro‘yxati
 *     responses:
 *       200:
 *         description: Mijozlar ro‘yxati muvaffaqiyatli qaytarildi
 *       500:
 *         description: Ichki server xatosi
 */
deliveryMethod.get("/getAll", deliveryController.getDeliveryMethods);

/**
 * @swagger
 * /deliveryMethod/getById/{id}:
 *   get:
 *     summary: ID bo‘yicha bitta mijozni olish
 *     tags: [DeliveryMethods]
 *     description: Mijozni ID orqali qidirish
 *     parameters:
 *       - in: path
 *         name: id
 *         description: delivery ID
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: delivery topildi
 *       404:
 *         description: delivery topilmadi
 *       500:
 *         description: Ichki server xatosi
 */
deliveryMethod.get("/getById/:id", deliveryController.getDeliveryMethodById);

/**
 * @swagger
 * /deliveryMethod/search:
 *   get:
 *     summary: Mijozni qidirish
 *     tags: [DeliveryMethods]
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
 *         description: delivery topilmadi
 *       500:
 *         description: Ichki server xatosi
 */
deliveryMethod.get("/search", deliveryController.searchDeliveryMethod);

/**
 * @swagger
 * /deliveryMethod/update/{id}:
 *   put:
 *     summary: Mijozni yangilash
 *     tags: [DeliveryMethods]
 *     description: delivery ma'lumotlarini o'zgartirish
 *     parameters:
 *       - in: path
 *         name: id
 *         description: delivery ID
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
 *         description: delivery yangilandi
 *       400:
 *         description: Noto'g'ri ma'lumot
 *       409:
 *         description: Bu telefon allaqachon boshqa delivery tomonidan ishlatilmoqda
 *       500:
 *         description: Ichki server xatosi
 */
deliveryMethod.put("/update/:id", deliveryController.updateDeliveryMethod);

/**
 * @swagger
 * /deliveryMethod/delete/{id}:
 *   delete:
 *     summary: Mijozni o‘chirish
 *     tags: [DeliveryMethods]
 *     description: ID orqali mijozni o‘chirish
 *     parameters:
 *       - in: path
 *         name: id
 *         description: O‘chiriladigan delivery ID
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: delivery o‘chirildi
 *       404:
 *         description: delivery topilmadi
 *       500:
 *         description: Ichki server xatosi
 */
deliveryMethod.delete("/delete/:id", deliveryController.deleteDeliveryMethod);

module.exports = { deliveryMethod };
