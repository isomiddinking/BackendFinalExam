const { Router } = require("express");
const humanCategoryRouter = Router();
const humanCategoryController = require("../controllers/humanCategroy.controller");

/**
 * @swagger
 * tags:
 *   name: HumanCategories
 *   description: HumanCategory boshqarish API endpointlari
 */

/**
 * @swagger
 * /humanCategory/create:
 *   post:
 *     summary: Yangi human category yaratish
 *     tags: [HumanCategories]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - start_age
 *               - finish_age
 *               - gender
 *             properties:
 *               name:
 *                 type: string
 *               start_age:
 *                 type: integer
 *               finish_age:
 *                 type: integer
 *               gender:
 *                 type: string
 *                 enum: [male, female]
 *     responses:
 *       201:
 *         description: HumanCategory yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       500:
 *         description: Server xatosi
 */
humanCategoryRouter.post("/create", humanCategoryController.createHumanCategory);

/**
 * @swagger
 * /humanCategory/getAll:
 *   get:
 *     summary: Barcha human category larni olish
 *     tags: [HumanCategories]
 *     responses:
 *       200:
 *         description: HumanCategory ro‘yxati
 *       500:
 *         description: Server xatosi
 */
humanCategoryRouter.get("/getAll", humanCategoryController.getHumanCategories);

/**
 * @swagger
 * /humanCategory/getById/{id}:
 *   get:
 *     summary: HumanCategory ni ID orqali olish
 *     tags: [HumanCategories]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: HumanCategory topildi
 *       404:
 *         description: HumanCategory topilmadi
 *       500:
 *         description: Server xatosi
 */
humanCategoryRouter.get("/getById/:id", humanCategoryController.getHumanCategoryById);

/**
 * @swagger
 * /humanCategory/search:
 *   get:
 *     summary: HumanCategory qidirish
 *     tags: [HumanCategories]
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
humanCategoryRouter.get("/search", humanCategoryController.searchHumanCategory);

/**
 * @swagger
 * /humanCategory/update/{id}:
 *   put:
 *     summary: HumanCategory ni yangilash
 *     tags: [HumanCategories]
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
 *               start_age:
 *                 type: integer
 *               finish_age:
 *                 type: integer
 *               gender:
 *                 type: string
 *                 enum: [male, female]
 *     responses:
 *       200:
 *         description: HumanCategory yangilandi
 *       404:
 *         description: HumanCategory topilmadi
 *       500:
 *         description: Server xatosi
 */
humanCategoryRouter.put("/update/:id", humanCategoryController.updateHumanCategory);

/**
 * @swagger
 * /humanCategory/delete/{id}:
 *   delete:
 *     summary: HumanCategory ni o‘chirish
 *     tags: [HumanCategories]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: HumanCategory o‘chirildi
 *       404:
 *         description: HumanCategory topilmadi
 *       500:
 *         description: Server xatosi
 */
humanCategoryRouter.delete("/delete/:id", humanCategoryController.deleteHumanCategory);

module.exports = { humanCategoryRouter };
