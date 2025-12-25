const { Router } = require("express");
const eventRouter = Router();
const eventController = require("../controllers/event.controller");

/**
 * @swagger
 * tags:
 *   name: Events
 *   description: Event boshqarish API endpointlari
 */

/**
 * @swagger
 * /event/create:
 *   post:
 *     summary: Yangi event yaratish
 *     tags: [Events]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - event_type_id
 *               - human_category_id
 *               - venue_id
 *               - lang_id
 *             properties:
 *               name:
 *                 type: string
 *               photo:
 *                 type: string
 *               start_date:
 *                 type: string
 *                 format: date
 *               start_time:
 *                 type: string
 *                 format: time
 *               finish_date:
 *                 type: string
 *                 format: date
 *               finish_time:
 *                 type: string
 *                 format: time
 *               info:
 *                 type: string
 *               event_type_id:
 *                 type: integer
 *               human_category_id:
 *                 type: integer
 *               venue_id:
 *                 type: integer
 *               lang_id:
 *                 type: integer
 *               release_date:
 *                 type: string
 *                 format: date
 *     responses:
 *       201:
 *         description: Event yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       500:
 *         description: Server xatosi
 */
eventRouter.post("/create", eventController.createEvent);

/**
 * @swagger
 * /event/getAll:
 *   get:
 *     summary: Barcha eventlarni olish
 *     tags: [Events]
 *     responses:
 *       200:
 *         description: Eventlar ro‘yxati
 *       500:
 *         description: Server xatosi
 */
eventRouter.get("/getAll", eventController.getEvents);

/**
 * @swagger
 * /event/getById/{id}:
 *   get:
 *     summary: Eventni ID orqali olish
 *     tags: [Events]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Event topildi
 *       404:
 *         description: Event topilmadi
 *       500:
 *         description: Server xatosi
 */
eventRouter.get("/getById/:id", eventController.getEventById);

/**
 * @swagger
 * /event/search:
 *   get:
 *     summary: Event qidirish
 *     tags: [Events]
 *     parameters:
 *       - in: query
 *         name: name
 *         schema:
 *           type: string
 *       - in: query
 *         name: venue_id
 *         schema:
 *           type: integer
 *       - in: query
 *         name: event_type_id
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Qidiruv natijalari
 *       400:
 *         description: Qidiruv parametri yo‘q
 *       500:
 *         description: Server xatosi
 */
eventRouter.get("/search", eventController.searchEvent);

/**
 * @swagger
 * /event/update/{id}:
 *   put:
 *     summary: Eventni yangilash
 *     tags: [Events]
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
 *               photo:
 *                 type: string
 *               start_date:
 *                 type: string
 *                 format: date
 *               start_time:
 *                 type: string
 *                 format: time
 *               finish_date:
 *                 type: string
 *                 format: date
 *               finish_time:
 *                 type: string
 *                 format: time
 *               info:
 *                 type: string
 *               event_type_id:
 *                 type: integer
 *               human_category_id:
 *                 type: integer
 *               venue_id:
 *                 type: integer
 *               lang_id:
 *                 type: integer
 *               release_date:
 *                 type: string
 *                 format: date
 *     responses:
 *       200:
 *         description: Event yangilandi
 *       404:
 *         description: Event topilmadi
 *       500:
 *         description: Server xatosi
 */
eventRouter.put("/update/:id", eventController.updateEvent);

/**
 * @swagger
 * /event/delete/{id}:
 *   delete:
 *     summary: Eventni o‘chirish
 *     tags: [Events]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Event o‘chirildi
 *       404:
 *         description: Event topilmadi
 *       500:
 *         description: Server xatosi
 */
eventRouter.delete("/delete/:id", eventController.deleteEvent);

module.exports = { eventRouter };
