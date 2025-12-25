const { Router } = require('express');
const region = Router();
const regionController = require('../controllers/region.controller');

/**
 * @swagger
 * tags:
 *   name: region
 *   description: region boshqarish uchun API endpointlari
 */

/**
 * @swagger
 * /region/register:
 *   post:
 *     summary: Yangi mijozni ro'yxatdan o'tkazish
 *     tags: [region]
 *     description: region yaratish (PostgreSQL)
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
 *         description: region muvaffaqiyatli yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       409:
 *         description: Bu telefon allaqachon mavjud
 *       500:
 *         description: Ichki server xatosi
 */
region.post("/register", regionController.createRegion);


/**
 * @swagger
 * /region/getAll:
 *   get:
 *     summary: Barcha mijozlarni olish
 *     tags: [region]
 *     description: Barcha mijozlar ro‘yxati
 *     responses:
 *       200:
 *         description: Mijozlar ro‘yxati muvaffaqiyatli qaytarildi
 *       500:
 *         description: Ichki server xatosi
 */
region.get("/getAll", regionController.getRegions);

/**
 * @swagger
 * /region/getById/{id}:
 *   get:
 *     summary: ID bo‘yicha bitta mijozni olish
 *     tags: [region]
 *     description: Mijozni ID orqali qidirish
 *     parameters:
 *       - in: path
 *         name: id
 *         description: region ID
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: region topildi
 *       404:
 *         description: region topilmadi
 *       500:
 *         description: Ichki server xatosi
 */
region.get("/getById/:id", regionController.getRegionById);

/**
 * @swagger
 * /region/search:
 *   get:
 *     summary: Mijozni qidirish
 *     tags: [region]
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
 *         description: region topilmadi
 *       500:
 *         description: Ichki server xatosi
 */
region.get("/search", regionController.searchRegion);

/**
 * @swagger
 * /region/update/{id}:
 *   put:
 *     summary: Mijozni yangilash
 *     tags: [region]
 *     description: region ma'lumotlarini o'zgartirish
 *     parameters:
 *       - in: path
 *         name: id
 *         description: region ID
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
 *         description: region yangilandi
 *       400:
 *         description: Noto'g'ri ma'lumot
 *       409:
 *         description: Bu telefon allaqachon boshqa region tomonidan ishlatilmoqda
 *       500:
 *         description: Ichki server xatosi
 */
region.put("/update/:id", regionController.updateRegion);

/**
 * @swagger
 * /region/delete/{id}:
 *   delete:
 *     summary: Mijozni o‘chirish
 *     tags: [region]
 *     description: ID orqali mijozni o‘chirish
 *     parameters:
 *       - in: path
 *         name: id
 *         description: O‘chiriladigan region ID
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: region o‘chirildi
 *       404:
 *         description: region topilmadi
 *       500:
 *         description: Ichki server xatosi
 */
region.delete("/delete/:id", regionController.deleteRegion);

module.exports = { region };
