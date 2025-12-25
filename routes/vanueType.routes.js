const { Router } = require("express");
const venueTypesRouter = Router();
const venueTypesController = require("../controllers/vanueType.controller");

/**
 * @swagger
 * tags:
 *   name: VenueTypes
 *   description: VenueTypes boshqarish API endpointlari
 */

/**
 * @swagger
 * /venueTypes/create:
 *   post:
 *     summary: Yangi venueType yaratish
 *     tags: [VenueTypes]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - venueId
 *               - typeId
 *             properties:
 *               venueId:
 *                 type: integer
 *               typeId:
 *                 type: integer
 *     responses:
 *       201:
 *         description: VenueType yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       500:
 *         description: Server xatosi
 */
venueTypesRouter.post("/create", venueTypesController.createVenueType);

/**
 * @swagger
 * /venueTypes/getAll:
 *   get:
 *     summary: Barcha venueTypes larni olish
 *     tags: [VenueTypes]
 *     responses:
 *       200:
 *         description: VenueTypes ro‘yxati
 *       500:
 *         description: Server xatosi
 */
venueTypesRouter.get("/getAll", venueTypesController.getVenueTypes);

/**
 * @swagger
 * /venueTypes/getById/{id}:
 *   get:
 *     summary: VenueType ni ID orqali olish
 *     tags: [VenueTypes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: VenueType topildi
 *       404:
 *         description: VenueType topilmadi
 *       500:
 *         description: Server xatosi
 */
venueTypesRouter.get("/getById/:id", venueTypesController.getVenueTypeById);

/**
 * @swagger
 * /venueTypes/search:
 *   get:
 *     summary: VenueType qidirish
 *     tags: [VenueTypes]
 *     parameters:
 *       - in: query
 *         name: venueId
 *         schema:
 *           type: integer
 *       - in: query
 *         name: typeId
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
venueTypesRouter.get("/search", venueTypesController.searchVenueType);

/**
 * @swagger
 * /venueTypes/update/{id}:
 *   put:
 *     summary: VenueType ni yangilash
 *     tags: [VenueTypes]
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
 *               venueId:
 *                 type: integer
 *               typeId:
 *                 type: integer
 *     responses:
 *       200:
 *         description: VenueType yangilandi
 *       404:
 *         description: VenueType topilmadi
 *       500:
 *         description: Server xatosi
 */
venueTypesRouter.put("/update/:id", venueTypesController.updateVenueType);

/**
 * @swagger
 * /venueTypes/delete/{id}:
 *   delete:
 *     summary: VenueType ni o‘chirish
 *     tags: [VenueTypes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: VenueType o‘chirildi
 *       404:
 *         description: VenueType topilmadi
 *       500:
 *         description: Server xatosi
 */
venueTypesRouter.delete("/delete/:id", venueTypesController.deleteVenueType);

module.exports = { venueTypesRouter };
