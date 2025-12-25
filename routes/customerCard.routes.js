const { Router } = require('express')
const customerCardRouter = Router()
const customerCardController = require('../controllers/customerCard.controller')

/**
 * @swagger
 * tags:
 *   name: CustomerCard
 *   description: Mijoz karta ma'lumotlari boshqaruvi
 */

/**
 * @swagger
 * /customer-card:
 *   post:
 *     summary: Yangi karta qo'shish
 *     tags: [CustomerCard]
 *     description: Mijoz uchun yangi karta yaratish
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - customer_id
 *               - name
 *               - phone
 *               - number
 *               - year
 *               - month
 *             properties:
 *               customer_id:
 *                 type: integer
 *                 description: Mijoz IDsi
 *               name:
 *                 type: string
 *                 description: Karta egasining to'liq ismi
 *               phone:
 *                 type: string
 *                 description: Telefon raqami
 *               number:
 *                 type: string
 *                 description: Karta raqami (16 ta raqam)
 *               year:
 *                 type: string
 *                 description: Amal qilish yili (4 ta belgi)
 *               month:
 *                 type: string
 *                 description: Amal qilish oyi (2 ta belgi)
 *               is_active:
 *                 type: boolean
 *                 description: Karta aktivmi
 *               is_main:
 *                 type: boolean
 *                 description: Asosiy kartami
 *     responses:
 *       201:
 *         description: Karta muvaffaqiyatli qo'shildi
 *       400:
 *         description: Validatsiya xatosi
 *       409:
 *         description: Karta raqami allaqachon mavjud
 *       500:
 *         description: Server xatosi
 */
customerCardRouter.post("/", customerCardController.createCustomerCard)

/**
 * @swagger
     * /customer-card/:
     *   get:
     *     summary: Barcha mijoz manzillarini olish
     *     tags: [CustomerCard]
     *     responses:
     *       200:
     *         description: Manzillar ro‘yxati qaytarildi
     *       500:
     *         description: Ichki server xatosi
     */
customerCardRouter.get("/", customerCardController.getCustomerCards)

/**
 * @swagger
 * /customer-card/search:
 *   get:
 *     summary: Kartalarni qidirish
 *     tags: [CustomerCard]
 *     parameters:
 *       - in: query
 *         name: query
 *         schema:
 *           type: string
 *         description: Qidiruv matni (name, phone, number bo'yicha)
 *       - in: query
 *         name: customer_id
 *         schema:
 *           type: integer
 *         description: Mijoz IDsi bo'yicha filtrlash
 *     responses:
 *       200:
 *         description: Qidiruv natijalari
 *       500:
 *         description: Server xatosi
 */
customerCardRouter.get("/search", customerCardController.searchCustomerCard)

/**
 * @swagger
 * /customer-card/{id}:
 *   get:
 *     summary: ID bo'yicha kartani olish
 *     tags: [CustomerCard]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Karta IDsi
 *     responses:
 *       200:
 *         description: Karta ma'lumotlari
 *       404:
 *         description: Karta topilmadi
 *       500:
 *         description: Server xatosi
 */
customerCardRouter.get("/:id", customerCardController.getCustomerCardById)



/**
 * @swagger
 * /customer-card/{id}:
 *   put:
 *     summary: Kartani yangilash
 *     tags: [CustomerCard]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Karta IDsi
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               phone:
 *                 type: string
 *               year:
 *                 type: string
 *               month:
 *                 type: string
 *               is_active:
 *                 type: boolean
 *               is_main:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: Karta yangilandi
 *       404:
 *         description: Karta topilmadi
 *       409:
 *         description: Yangi karta raqami allaqachon mavjud
 *       500:
 *         description: Server xatosi
 */
customerCardRouter.put("/:id", customerCardController.updateCustomerCard)

/**
 * @swagger
 * /customer-card/{id}:
 *   delete:
 *     summary: Kartani o'chirish
 *     tags: [CustomerCard]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Karta IDsi
 *     responses:
 *       200:
 *         description: Karta o'chirildi
 *       404:
 *         description: Karta topilmadi
 *       500:
 *         description: Server xatosi
 */
customerCardRouter.delete("/:id", customerCardController.deleteCustomerCard)



module.exports = {customerCardRouter}