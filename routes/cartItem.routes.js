const { Router } = require("express");
const cartItem = Router();
const cartItemController = require("../controllers/cartItems.controller");

/**
 * @swagger
 * tags:
 *   name: CartItems
 *   description: CartItem (savatchadagi mahsulotlar) boshqarish uchun API endpointlari
 */

/**
 * @swagger
 * /cartItem/register:
 *   post:
 *     summary: Yangi cart item qo‘shish
 *     tags: [CartItems]
 *     description: Cartga ticket qo‘shish
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - ticket_id
 *               - cart_id
 *             properties:
 *               ticket_id:
 *                 type: integer
 *               cart_id:
 *                 type: integer
 *     responses:
 *       201:
 *         description: CartItem muvaffaqiyatli yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       409:
 *         description: Bu ticket cartda allaqachon mavjud
 *       500:
 *         description: Ichki server xatosi
 */
cartItem.post("/register", cartItemController.createCartItem);

/**
 * @swagger
 * /cartItem/getAll:
 *   get:
 *     summary: Barcha cart itemlarni olish
 *     tags: [CartItems]
 *     description: CartItemlar ro‘yxati
 *     responses:
 *       200:
 *         description: CartItemlar muvaffaqiyatli qaytarildi
 *       500:
 *         description: Ichki server xatosi
 */
cartItem.get("/getAll", cartItemController.getCartItems);

/**
 * @swagger
 * /cartItem/getById/{id}:
 *   get:
 *     summary: ID bo‘yicha cart item olish
 *     tags: [CartItems]
 *     description: CartItemni ID orqali qidirish
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: CartItem ID
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: CartItem topildi
 *       404:
 *         description: CartItem topilmadi
 *       500:
 *         description: Ichki server xatosi
 */
cartItem.get("/getById/:id", cartItemController.getCartItemById);

/**
 * @swagger
 * /cartItem/search:
 *   get:
 *     summary: CartItem qidirish
 *     tags: [CartItems]
 *     description: cart_id yoki ticket_id orqali qidirish
 *     parameters:
 *       - in: query
 *         name: cart_id
 *         required: false
 *         schema:
 *           type: integer
 *       - in: query
 *         name: ticket_id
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
cartItem.get("/search", cartItemController.searchCartItem);

/**
 * @swagger
 * /cartItem/update/{id}:
 *   put:
 *     summary: CartItemni yangilash
 *     tags: [CartItems]
 *     description: CartItem ma'lumotlarini o‘zgartirish
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: CartItem ID
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               ticket_id:
 *                 type: integer
 *               cart_id:
 *                 type: integer
 *     responses:
 *       200:
 *         description: CartItem yangilandi
 *       400:
 *         description: Noto‘g‘ri ma’lumot
 *       404:
 *         description: CartItem topilmadi
 *       500:
 *         description: Ichki server xatosi
 */
cartItem.put("/update/:id", cartItemController.updateCartItem);

/**
 * @swagger
 * /cartItem/delete/{id}:
 *   delete:
 *     summary: CartItemni o‘chirish
 *     tags: [CartItems]
 *     description: CartItemni ID orqali o‘chirish
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: O‘chiriladigan cart item ID
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: CartItem o‘chirildi
 *       404:
 *         description: CartItem topilmadi
 *       500:
 *         description: Ichki server xatosi
 */
cartItem.delete("/delete/:id", cartItemController.deleteCartItem);

module.exports = { cartItem };
