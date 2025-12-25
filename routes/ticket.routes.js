const { Router } = require("express");
const ticket = Router();
const ticketController = require("../controllers/ticket.controller");

/**
 * @swagger
 * tags:
 *   name: Tickets
 *   description: Ticket boshqarish uchun API endpointlari
 */

/**
 * @swagger
 * /ticket/register:
 *   post:
 *     summary: Yangi ticket yaratish
 *     tags: [Tickets]
 *     description: Ticket yaratish (PostgreSQL)
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - event_id
 *               - seat_id
 *               - price
 *               - service_fee
 *               - status_id
 *               - ticket_type
 *             properties:
 *               event_id:
 *                 type: integer
 *               seat_id:
 *                 type: integer
 *               price:
 *                 type: number
 *                 format: decimal
 *               service_fee:
 *                 type: number
 *                 format: decimal
 *               status_id:
 *                 type: integer
 *               ticket_type:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Ticket muvaffaqiyatli yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       500:
 *         description: Ichki server xatosi
 */
ticket.post("/register", ticketController.createTicket);

/**
 * @swagger
 * /ticket/getAll:
 *   get:
 *     summary: Barcha ticketlarni olish
 *     tags: [Tickets]
 *     description: Ticketlar ro‘yxati
 *     responses:
 *       200:
 *         description: Ticketlar muvaffaqiyatli qaytarildi
 *       500:
 *         description: Ichki server xatosi
 */
ticket.get("/getAll", ticketController.getTickets);

/**
 * @swagger
 * /ticket/getById/{id}:
 *   get:
 *     summary: ID bo‘yicha ticket olish
 *     tags: [Tickets]
 *     description: Ticketni ID orqali qidirish
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Ticket ID
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Ticket topildi
 *       404:
 *         description: Ticket topilmadi
 *       500:
 *         description: Ichki server xatosi
 */
ticket.get("/getById/:id", ticketController.getTicketById);

/**
 * @swagger
 * /ticket/search:
 *   get:
 *     summary: Ticket qidirish
 *     tags: [Tickets]
 *     description: event_id, status_id yoki ticket_type orqali qidirish
 *     parameters:
 *       - in: query
 *         name: event_id
 *         required: false
 *         schema:
 *           type: integer
 *       - in: query
 *         name: status_id
 *         required: false
 *         schema:
 *           type: integer
 *       - in: query
 *         name: ticket_type
 *         required: false
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Qidiruv natijalari
 *       400:
 *         description: Qidiruv parametri berilmadi
 *       500:
 *         description: Ichki server xatosi
 */
ticket.get("/search", ticketController.searchTicket);

/**
 * @swagger
 * /ticket/update/{id}:
 *   put:
 *     summary: Ticketni yangilash
 *     tags: [Tickets]
 *     description: Ticket ma'lumotlarini o‘zgartirish
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Ticket ID
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               price:
 *                 type: number
 *                 format: decimal
 *               service_fee:
 *                 type: number
 *                 format: decimal
 *               status_id:
 *                 type: integer
 *               ticket_type:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Ticket yangilandi
 *       400:
 *         description: Noto‘g‘ri ma’lumot
 *       404:
 *         description: Ticket topilmadi
 *       500:
 *         description: Ichki server xatosi
 */
ticket.put("/update/:id", ticketController.updateTicket);

/**
 * @swagger
 * /ticket/delete/{id}:
 *   delete:
 *     summary: Ticketni o‘chirish
 *     tags: [Tickets]
 *     description: Ticketni ID orqali o‘chirish
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: O‘chiriladigan ticket ID
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Ticket o‘chirildi
 *       404:
 *         description: Ticket topilmadi
 *       500:
 *         description: Ichki server xatosi
 */
ticket.delete("/delete/:id", ticketController.deleteTicket);

module.exports = { ticket };
