const { Router } = require("express");
const venuePhotoRouter = Router();
const venuePhotoController = require("../controllers/vanuePhoto.controller");

/**
 * @swagger
 * tags:
 *   name: VenuePhotos
 *   description: VenuePhoto boshqarish API endpointlari
 */

/**
 * @swagger
 * /venuePhoto/create:
 *   post:
 *     summary: Yangi venue photo yaratish
 *     tags: [VenuePhotos]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - venueId
 *               - url
 *             properties:
 *               venueId:
 *                 type: integer
 *               url:
 *                 type: string
 *     responses:
 *       201:
 *         description: VenuePhoto yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       500:
 *         description: Server xatosi
 */
venuePhotoRouter.post("/create", venuePhotoController.createVenuePhoto);

/**
 * @swagger
 * /venuePhoto/getAll:
 *   get:
 *     summary: Barcha venue photo larni olish
 *     tags: [VenuePhotos]
 *     responses:
 *       200:
 *         description: VenuePhoto ro‘yxati
 *       500:
 *         description: Server xatosi
 */
venuePhotoRouter.get("/getAll", venuePhotoController.getVenuePhotos);

/**
 * @swagger
 * /venuePhoto/getById/{id}:
 *   get:
 *     summary: VenuePhoto ni ID orqali olish
 *     tags: [VenuePhotos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: VenuePhoto topildi
 *       404:
 *         description: VenuePhoto topilmadi
 *       500:
 *         description: Server xatosi
 */
venuePhotoRouter.get("/getById/:id", venuePhotoController.getVenuePhotoById);

/**
 * @swagger
 * /venuePhoto/search:
 *   get:
 *     summary: VenuePhoto qidirish
 *     tags: [VenuePhotos]
 *     parameters:
 *       - in: query
 *         name: venueId
 *         schema:
 *           type: integer
 *       - in: query
 *         name: url
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Qidiruv natijalari
 *       400:
 *         description: Kamida bitta qidiruv parametri kerak
 *       500:
 *         description: Server xatosi
 */
venuePhotoRouter.get("/search", venuePhotoController.searchVenuePhoto);

/**
 * @swagger
 * /venuePhoto/update/{id}:
 *   put:
 *     summary: VenuePhoto ni yangilash
 *     tags: [VenuePhotos]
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
 *               url:
 *                 type: string
 *     responses:
 *       200:
 *         description: VenuePhoto yangilandi
 *       404:
 *         description: VenuePhoto topilmadi
 *       500:
 *         description: Server xatosi
 */
venuePhotoRouter.put("/update/:id", venuePhotoController.updateVenuePhoto);

/**
 * @swagger
 * /venuePhoto/delete/{id}:
 *   delete:
 *     summary: VenuePhoto ni o‘chirish
 *     tags: [VenuePhotos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: VenuePhoto o‘chirildi
 *       404:
 *         description: VenuePhoto topilmadi
 *       500:
 *         description: Server xatosi
 */
venuePhotoRouter.delete("/delete/:id", venuePhotoController.deleteVenuePhoto);

module.exports = { venuePhotoRouter };
