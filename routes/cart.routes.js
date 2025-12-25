const { Router } = require("express");
const cart = Router();
const cartController = require("../controllers/cart.controller");

/**
 * @swagger
 * tags:
 *   name: Carts
 *   description: Cart (savatcha) boshqarish uchun API endpointlari
 */

/**
 * @swagger
 * /cart/register:
 *   post:
 *     summary: Yangi cart yaratish
 *     tags: [Carts]
 *     description: Cart yaratish (PostgreSQL)
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - customer_id
 *               - status_id
 *             properties:
 *               customer_id:
 *                 type: integer
 *               status_id:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Cart muvaffaqiyatli yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       500:
 *         description: Ichki server xatosi
 */
cart.post("/register", cartController.createCart);

/**
 * @swagger
 * /cart/getAll:
 *   get:
 *     summary: Barcha cartlarni olish
 *     tags: [Carts]
 *     description: Cartlar ro‘yxati
 *     responses:
 *       200:
 *         description: Cartlar muvaffaqiyatli qaytarildi
 *       500:
 *         description: Ichki server xatosi
 */
cart.get("/getAll", cartController.getCarts);

/**
 * @swagger
 * /cart/getById/{id}:
 *   get:
 *     summary: ID bo‘yicha cart olish
 *     tags: [Carts]
 *     description: Cartni ID orqali qidirish
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Cart ID
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Cart topildi
 *       404:
 *         description: Cart topilmadi
 *       500:
 *         description: Ichki server xatosi
 */
cart.get("/getById/:id", cartController.getCartById);

/**
 * @swagger
 * /cart/search:
 *   get:
 *     summary: Cart qidirish
 *     tags: [Carts]
 *     description: customer_id yoki status_id orqali qidirish
 *     parameters:
 *       - in: query
 *         name: customer_id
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
cart.get("/search", cartController.searchCart);

/**
 * @swagger
 * /cart/update/{id}:
 *   put:
 *     summary: Cartni yangilash
 *     tags: [Carts]
 *     description: Cart ma'lumotlarini o‘zgartirish
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Cart ID
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               status_id:
 *                 type: integer
 *               fineshedAt:
 *                 type: string
 *                 format: date-time
 *     responses:
 *       200:
 *         description: Cart yangilandi
 *       400:
 *         description: Noto‘g‘ri ma’lumot
 *       404:
 *         description: Cart topilmadi
 *       500:
 *         description: Ichki server xatosi
 */
cart.put("/update/:id", cartController.updateCart);

/**
 * @swagger
 * /cart/delete/{id}:
 *   delete:
 *     summary: Cartni o‘chirish
 *     tags: [Carts]
 *     description: Cartni ID orqali o‘chirish
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: O‘chiriladigan cart ID
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Cart o‘chirildi
 *       404:
 *         description: Cart topilmadi
 *       500:
 *         description: Ichki server xatosi
 */
cart.delete("/delete/:id", cartController.deleteCart);

module.exports = { cart };
