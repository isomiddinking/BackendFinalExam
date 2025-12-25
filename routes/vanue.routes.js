const { Router } = require("express");
const venueRouter = Router();
const venueController = require("../controllers/vanue.controller");

/**
 * @swagger
 * tags:
 *   name: Venues
 *   description: Venue boshqarish API endpointlari
 */

/**
 * @swagger
 * /venue/create:
 *   post:
 *     summary: Yangi venue yaratish
 *     tags: [Venues]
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
 *               address:
 *                 type: string
 *               location:
 *                 type: string
 *               site:
 *                 type: string
 *               phone:
 *                 type: string
 *               schema:
 *                 type: string
 *               regionId:
 *                 type: integer
 *               districtId:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Venue yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       500:
 *         description: Server xatosi
 */
venueRouter.post("/create", venueController.createVenue);

/**
 * @swagger
 * /venue/getAll:
 *   get:
 *     summary: Barcha venue larni olish
 *     tags: [Venues]
 *     responses:
 *       200:
 *         description: Venue ro‘yxati
 *       500:
 *         description: Server xatosi
 */
venueRouter.get("/getAll", venueController.getVenues);

/**
 * @swagger
 * /venue/getById/{id}:
 *   get:
 *     summary: Venue ni ID orqali olish
 *     tags: [Venues]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Venue topildi
 *       404:
 *         description: Venue topilmadi
 *       500:
 *         description: Server xatosi
 */
venueRouter.get("/getById/:id", venueController.getVenueById);

/**
 * @swagger
 * /venue/search:
 *   get:
 *     summary: Venue qidirish
 *     tags: [Venues]
 *     parameters:
 *       - in: query
 *         name: name
 *         schema:
 *           type: string
 *       - in: query
 *         name: address
 *         schema:
 *           type: string
 *       - in: query
 *         name: location
 *         schema:
 *           type: string
 *       - in: query
 *         name: regionId
 *         schema:
 *           type: integer
 *       - in: query
 *         name: districtId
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
venueRouter.get("/search", venueController.searchVenue);

/**
 * @swagger
 * /venue/update/{id}:
 *   put:
 *     summary: Venue ni yangilash
 *     tags: [Venues]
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
 *               address:
 *                 type: string
 *               location:
 *                 type: string
 *               site:
 *                 type: string
 *               phone:
 *                 type: string
 *               schema:
 *                 type: string
 *               regionId:
 *                 type: integer
 *               districtId:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Venue yangilandi
 *       404:
 *         description: Venue topilmadi
 *       500:
 *         description: Server xatosi
 */
venueRouter.put("/update/:id", venueController.updateVenue);

/**
 * @swagger
 * /venue/delete/{id}:
 *   delete:
 *     summary: Venue ni o‘chirish
 *     tags: [Venues]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Venue o‘chirildi
 *       404:
 *         description: Venue topilmadi
 *       500:
 *         description: Server xatosi
 */
venueRouter.delete("/delete/:id", venueController.deleteVenue);

module.exports = { venueRouter };
