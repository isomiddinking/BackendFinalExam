const { Router } = require('express');
const ticketStatus = Router();
const ticketStatusController = require('../controllers/ticektStatus.controller');

/**
 * @swagger
 * tags:
 *   name: TicketStatus
 *   description: ticketStatus boshqarish uchun API endpointlari
 */

/**
 * @swagger
 * /ticketStatus/register:
 *   post:
 *     summary: Yangi mijozni ro'yxatdan o'tkazish
 *     tags: [TicketStatus]
 *     description: ticketStatus yaratish (PostgreSQL)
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
 *         description: ticketStatus muvaffaqiyatli yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       409:
 *         description: Bu telefon allaqachon mavjud
 *       500:
 *         description: Ichki server xatosi
 */
ticketStatus.post("/register", ticketStatusController.createTicket_status);


/**
 * @swagger
 * /ticketStatus/getAll:
 *   get:
 *     summary: Barcha mijozlarni olish
 *     tags: [TicketStatus]
 *     description: Barcha mijozlar ro‘yxati
 *     responses:
 *       200:
 *         description: Mijozlar ro‘yxati muvaffaqiyatli qaytarildi
 *       500:
 *         description: Ichki server xatosi
 */
ticketStatus.get("/getAll", ticketStatusController.getTicket_statuss);

/**
 * @swagger
 * /ticketStatus/getById/{id}:
 *   get:
 *     summary: ID bo‘yicha bitta mijozni olish
 *     tags: [TicketStatus]
 *     description: Mijozni ID orqali qidirish
 *     parameters:
 *       - in: path
 *         name: id
 *         description: ticketStatus ID
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: ticketStatus topildi
 *       404:
 *         description: ticketStatus topilmadi
 *       500:
 *         description: Ichki server xatosi
 */
ticketStatus.get("/getById/:id", ticketStatusController.getTicket_statusById);

/**
 * @swagger
 * /ticketStatus/search:
 *   get:
 *     summary: Mijozni qidirish
 *     tags: [TicketStatus]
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
 *         description: ticketStatus topilmadi
 *       500:
 *         description: Ichki server xatosi
 */
ticketStatus.get("/search", ticketStatusController.searchTicket_status);

/**
 * @swagger
 * /ticketStatus/update/{id}:
 *   put:
 *     summary: Mijozni yangilash
 *     tags: [TicketStatus]
 *     description: ticketStatus ma'lumotlarini o'zgartirish
 *     parameters:
 *       - in: path
 *         name: id
 *         description: ticketStatus ID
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
 *         description: ticketStatus yangilandi
 *       400:
 *         description: Noto'g'ri ma'lumot
 *       409:
 *         description: Bu telefon allaqachon boshqa ticketStatus tomonidan ishlatilmoqda
 *       500:
 *         description: Ichki server xatosi
 */
ticketStatus.put("/update/:id", ticketStatusController.updateTicket_status);

/**
 * @swagger
 * /ticketStatus/delete/{id}:
 *   delete:
 *     summary: Mijozni o‘chirish
 *     tags: [TicketStatus]
 *     description: ID orqali mijozni o‘chirish
 *     parameters:
 *       - in: path
 *         name: id
 *         description: O‘chiriladigan ticketStatus ID
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: ticketStatus o‘chirildi
 *       404:
 *         description: ticketStatus topilmadi
 *       500:
 *         description: Ichki server xatosi
 */
ticketStatus.delete("/delete/:id", ticketStatusController.deleteTicket_status);

module.exports = { ticketStatus };
