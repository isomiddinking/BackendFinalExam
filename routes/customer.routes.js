const { Router } = require('express');
const customer = Router();
const customersController = require('../controllers/customer.controller');

/**
 * @swagger
 * tags:
 *   name: Customers
 *   description: Customer boshqarish uchun API endpointlari
 */

/**
 * @swagger
 * /customer/register:
 *   post:
 *     summary: Yangi mijozni ro'yxatdan o'tkazish
 *     tags: [Customers]
 *     description: Customer yaratish (PostgreSQL)
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - first_name
 *               - last_name
 *               - phone
 *               - hashed_password
 *             properties:
 *               first_name:
 *                 type: string
 *                 description: Mijoz ismi
 *               last_name:
 *                 type: string
 *                 description: Mijoz familiyasi
 *               phone:
 *                 type: string
 *                 description: Telefon raqami
 *               hashed_password:
 *                 type: string
 *                 description: Parol (shifrlangan holda saqlanadi)
 *               email:
 *                 type: string
 *                 description: Email manzil
 *               birth_date:
 *                 type: string
 *                 format: date
 *                 description: Tug'ilgan sana
 *               gender:
 *                 type: integer
 *                 description: Jins (1 - erkak, 2 - ayol)
 *               lang_id:
 *                 type: integer
 *                 description: Til identifikatori
 *     responses:
 *       201:
 *         description: Mijoz muvaffaqiyatli yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       409:
 *         description: Bu telefon allaqachon mavjud
 *       500:
 *         description: Ichki server xatosi
 */
customer.post("/register", customersController.createCustoemr);


/**
 * @swagger
 * /customer/getAll:
 *   get:
 *     summary: Barcha mijozlarni olish
 *     tags: [Customers]
 *     description: Barcha mijozlar ro‘yxati
 *     responses:
 *       200:
 *         description: Mijozlar ro‘yxati muvaffaqiyatli qaytarildi
 *       500:
 *         description: Ichki server xatosi
 */
customer.get("/getAll", customersController.getCustomers);

/**
 * @swagger
 * /customer/getById/{id}:
 *   get:
 *     summary: ID bo‘yicha bitta mijozni olish
 *     tags: [Customers]
 *     description: Mijozni ID orqali qidirish
 *     parameters:
 *       - in: path
 *         name: id
 *         description: Mijoz ID
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Mijoz topildi
 *       404:
 *         description: Mijoz topilmadi
 *       500:
 *         description: Ichki server xatosi
 */
customer.get("/getById/:id", customersController.getCustomerById);

/**
 * @swagger
 * /customer/search:
 *   get:
 *     summary: Mijozni qidirish
 *     tags: [Customers]
 *     description: Ism, email yoki telefon bo‘yicha qidirish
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
 *         description: Mijoz topilmadi
 *       500:
 *         description: Ichki server xatosi
 */
customer.get("/search", customersController.searchCustomer);

/**
 * @swagger
 * /customer/update/{id}:
 *   put:
 *     summary: Mijozni yangilash
 *     tags: [Customers]
 *     description: Mijoz ma'lumotlarini o'zgartirish
 *     parameters:
 *       - in: path
 *         name: id
 *         description: Mijoz ID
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
 *               first_name:
 *                 type: string
 *               last_name:
 *                 type: string
 *               phone:
 *                 type: string
 *               hashed_password:
 *                 type: string
 *                 description: Yangi parol (agar o'zgartirilmoqchi bo'lsa)
 *               email:
 *                 type: string
 *               birth_date:
 *                 type: string
 *                 format: date
 *               gender:
 *                 type: integer
 *               lang_id:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Mijoz yangilandi
 *       400:
 *         description: Noto'g'ri ma'lumot
 *       409:
 *         description: Bu telefon allaqachon boshqa mijoz tomonidan ishlatilmoqda
 *       500:
 *         description: Ichki server xatosi
 */
customer.put("/update/:id", customersController.updateCustomer);

/**
 * @swagger
 * /customer/delete/{id}:
 *   delete:
 *     summary: Mijozni o‘chirish
 *     tags: [Customers]
 *     description: ID orqali mijozni o‘chirish
 *     parameters:
 *       - in: path
 *         name: id
 *         description: O‘chiriladigan mijoz ID
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Mijoz o‘chirildi
 *       404:
 *         description: Mijoz topilmadi
 *       500:
 *         description: Ichki server xatosi
 */
customer.delete("/delete/:id", customersController.deleteCustomer);

module.exports = { customer };
