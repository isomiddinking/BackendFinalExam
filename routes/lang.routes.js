const { Router } = require("express");
const langRouter = Router();
const langController = require("../controllers/long.controller");

/**
 * @swagger
 * tags:
 *   name: Langs
 *   description: Til (Language) boshqarish API endpointlari
 */

/**
 * @swagger
 * /lang/create:
 *   post:
 *     summary: Yangi til yaratish
 *     tags: [Langs]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *             properties:
 *               name:
 *                 type: string
 *     responses:
 *       201:
 *         description: Til yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       409:
 *         description: Til allaqachon mavjud
 *       500:
 *         description: Server xatosi
 */
langRouter.post("/create", langController.createLang);

/**
 * @swagger
 * /lang/getAll:
 *   get:
 *     summary: Barcha tillarni olish
 *     tags: [Langs]
 *     responses:
 *       200:
 *         description: Til ro‘yxati
 *       500:
 *         description: Server xatosi
 */
langRouter.get("/getAll", langController.getLangs);

/**
 * @swagger
 * /lang/getById/{id}:
 *   get:
 *     summary: Tilni ID orqali olish
 *     tags: [Langs]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Til topildi
 *       404:
 *         description: Til topilmadi
 *       500:
 *         description: Server xatosi
 */
langRouter.get("/getById/:id", langController.getLangById);

/**
 * @swagger
 * /lang/search:
 *   get:
 *     summary: Til qidirish
 *     tags: [Langs]
 *     parameters:
 *       - in: query
 *         name: name
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Qidiruv natijalari
 *       400:
 *         description: Qidiruv parametri yo‘q
 *       500:
 *         description: Server xatosi
 */
langRouter.get("/search", langController.searchLang);

/**
 * @swagger
 * /lang/update/{id}:
 *   put:
 *     summary: Tilni yangilash
 *     tags: [Langs]
 *     parameters:
 *       - in: path
 *         name: id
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
 *         description: Til yangilandi
 *       404:
 *         description: Til topilmadi
 *       409:
 *         description: Bu nom allaqachon mavjud
 *       500:
 *         description: Server xatosi
 */
langRouter.put("/update/:id", langController.updateLang);

/**
 * @swagger
 * /lang/delete/{id}:
 *   delete:
 *     summary: Tilni o‘chirish
 *     tags: [Langs]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Til o‘chirildi
 *       404:
 *         description: Til topilmadi
 *       500:
 *         description: Server xatosi
 */
langRouter.delete("/delete/:id", langController.deleteLang);

module.exports = { langRouter };
