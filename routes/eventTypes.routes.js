const { Router } = require("express");
const eventTypeRouter = Router();
const eventTypeController = require("../controllers/eventTypes.controller");

/**
 * @swagger
 * tags:
 *   name: EventTypes
 *   description: Event turlari uchun API endpointlar
 */

/**
 * @swagger
 * /eventType/create:
 *   post:
 *     summary: Yangi event turi yaratish
 *     tags: [EventTypes]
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
 *         description: EventType yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       409:
 *         description: EventType allaqachon mavjud
 *       500:
 *         description: Server xatosi
 */
eventTypeRouter.post("/create", eventTypeController.createEventType);

/**
 * @swagger
 * /eventType/getAll:
 *   get:
 *     summary: Barcha event turlarini olish
 *     tags: [EventTypes]
 *     responses:
 *       200:
 *         description: EventType ro‘yxati
 *       500:
 *         description: Server xatosi
 */
eventTypeRouter.get("/getAll", eventTypeController.getEventTypes);

/**
 * @swagger
 * /eventType/getById/{id}:
 *   get:
 *     summary: EventType ni ID orqali olish
 *     tags: [EventTypes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: EventType topildi
 *       404:
 *         description: EventType topilmadi
 *       500:
 *         description: Server xatosi
 */
eventTypeRouter.get("/getById/:id", eventTypeController.getEventTypeById);

/**
 * @swagger
 * /eventType/search:
 *   get:
 *     summary: EventType qidirish
 *     tags: [EventTypes]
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
eventTypeRouter.get("/search", eventTypeController.searchEventType);

/**
 * @swagger
 * /eventType/update/{id}:
 *   put:
 *     summary: EventType ni yangilash
 *     tags: [EventTypes]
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
 *         description: EventType yangilandi
 *       404:
 *         description: EventType topilmadi
 *       409:
 *         description: Bu nom allaqachon mavjud
 *       500:
 *         description: Server xatosi
 */
eventTypeRouter.put("/update/:id", eventTypeController.updateEventType);

/**
 * @swagger
 * /eventType/delete/{id}:
 *   delete:
 *     summary: EventType ni o‘chirish
 *     tags: [EventTypes]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: EventType o‘chirildi
 *       404:
 *         description: EventType topilmadi
 *       500:
 *         description: Server xatosi
 */
eventTypeRouter.delete("/delete/:id", eventTypeController.deleteEventType);

module.exports = { eventTypeRouter };
