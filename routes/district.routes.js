const { Router } = require("express");
const districtRouter = Router();
const districtController = require("../controllers/district.controller");

/**
 * @swagger
 * tags:
 *   name: Districts
 *   description: District boshqarish API endpointlari
 */

/**
 * @swagger
 * /district/create:
 *   post:
 *     summary: Yangi district yaratish
 *     tags: [Districts]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - regionId
 *             properties:
 *               name:
 *                 type: string
 *               regionId:
 *                 type: integer
 *     responses:
 *       201:
 *         description: District yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       500:
 *         description: Server xatosi
 */
districtRouter.post("/create", districtController.createDistrict);

/**
 * @swagger
 * /district/getAll:
 *   get:
 *     summary: Barcha districtlarni olish
 *     tags: [Districts]
 *     responses:
 *       200:
 *         description: Districtlar ro‘yxati
 *       500:
 *         description: Server xatosi
 */
districtRouter.get("/getAll", districtController.getDistricts);

/**
 * @swagger
 * /district/getById/{id}:
 *   get:
 *     summary: Districtni ID orqali olish
 *     tags: [Districts]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: District topildi
 *       404:
 *         description: District topilmadi
 *       500:
 *         description: Server xatosi
 */
districtRouter.get("/getById/:id", districtController.getDistrictById);

/**
 * @swagger
 * /district/search:
 *   get:
 *     summary: District qidirish
 *     tags: [Districts]
 *     parameters:
 *       - in: query
 *         name: name
 *         schema:
 *           type: string
 *       - in: query
 *         name: regionId
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Qidiruv natijalari
 *       400:
 *         description: Kamida bitta qidiruv parametri kerak
 *       500:
 *         description: Server xatosi
 */
districtRouter.get("/search", districtController.searchDistrict);

/**
 * @swagger
 * /district/update/{id}:
 *   put:
 *     summary: Districtni yangilash
 *     tags: [Districts]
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
 *               regionId:
 *                 type: integer
 *     responses:
 *       200:
 *         description: District yangilandi
 *       404:
 *         description: District topilmadi
 *       500:
 *         description: Server xatosi
 */
districtRouter.put("/update/:id", districtController.updateDistrict);

/**
 * @swagger
 * /district/delete/{id}:
 *   delete:
 *     summary: Districtni o‘chirish
 *     tags: [Districts]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: District o‘chirildi
 *       404:
 *         description: District topilmadi
 *       500:
 *         description: Server xatosi
 */
districtRouter.delete("/delete/:id", districtController.deleteDistrict);

module.exports = { districtRouter };
