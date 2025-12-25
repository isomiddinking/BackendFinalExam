const { Router } = require('express')
const admin = Router()
const adminsController = require('../controllers/admin.controller')

/**
 * @swagger
 * tags:
 *   name: Admins
 *   description: admin boshqarish uchun API endpointlari
 */

/**
 * @swagger
 * /admin/register:
 *   post:
 *     summary: Yangi adminni ro'yxatdan o'tkazish
 *     tags: [Admins]
 *     description: Admin yaratish (PostgreSQL)
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - login
 *               - hashed_password
 *             properties:
 *               name:
 *                 type: string
 *                 description: Admin ismi
 *               login:
 *                 type: string
 *                 description: Adminning login nomi
 *               hashed_password:
 *                 type: string
 *                 description: Adminning paroli (shifrlangan holda saqlanadi)
 *               is_active:
 *                 type: boolean
 *                 description: Admin faol yoki nofaol
 *                 default: true
 *               is_creator:
 *                 type: boolean
 *                 description: Admin yaratuvchi hisoblansinmi
 *                 default: false
 *     responses:
 *       201:
 *         description: Admin muvaffaqiyatli yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       409:
 *         description: Bu login allaqachon mavjud
 *       500:
 *         description: Ichki server xatosi
 */
admin.post("/register", adminsController.createAdmin)

/**
 * @swagger
 * /admin/login:
 *   post:
 *     summary: Admin tizimga kirishi
 *     tags: [Admins]
 *     description: Login va parol orqali autentifikatsiya
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - login
 *               - password
 *             properties:
 *               login:
 *                 type: string
 *                 description: Admin login nomi
 *               password:
 *                 type: string
 *                 description: Admin paroli
 *     responses:
 *       200:
 *         description: Muvaffaqiyatli kirish
 *       401:
 *         description: Noto'g'ri login yoki parol
 *       404:
 *         description: Admin topilmadi
 *       500:
 *         description: Ichki server xatosi
 */
admin.post("/login", adminsController.loginAdmin)

/**
 * @swagger
 * /admin/getAdmin:
 *   get:
 *     summary: Barcha adminlarni olish
 *     tags: [Admins]
 *     description: Barcha adminlar ro‘yxati
 *     responses:
 *       200:
 *         description: adminlar ro‘yxati muvaffaqiyatli qaytarildi
 *       500:
 *         description: Ichki server xatosi
 */
admin.get('/getAdmin', adminsController.getAdmins)


/**
 * @swagger
 * /admin/getAdminById/{id}:
 *   get:
 *     summary: ID bo‘yicha bitta adminni olish
 *     tags: [Admins]
 *     description: adminni ID orqali qidirish
 *     parameters:
 *       - in: path
 *         name: id
 *         description: admin ID
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: admin topildi
 *       400:
 *         description: admin topilmadi
 *       500:
 *         description: Ichki server xatosi
 */
admin.get("/getAdminById/:id", adminsController.getAdminById)


/**
 * @swagger
 * /admin/searchAdmin:
 *   get:
 *     summary: adminni qidirish
 *     tags: [Admins]
 *     description: Ism yoki email bo‘yicha qidirish
 *     parameters:
 *       - in: query
 *         name: query
 *         description: Qidiruv uchun tekst
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Qidiruv natijalari qaytarildi
 *       400:
 *         description: admin topilmadi
 *       500:
 *         description: Ichki server xatosi
 */
admin.get("/searchAdmin", adminsController.searchAdmin)


/**
/**
 * @swagger
 * /admin/updateAdmin/{id}:
 *   put:
 *     summary: Adminni yangilash
 *     tags: [Admins]
 *     description: Admin ma'lumotlarini o'zgartirish
 *     parameters:
 *       - in: path
 *         name: id
 *         description: Admin ID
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
 *               login:
 *                 type: string
 *               hashed_password:
 *                 type: string
 *                 description: Yangi parol (agar o'zgartirilmoqchi bo'lsa)
 *               is_active:
 *                 type: boolean
 *               is_creator:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: Admin yangilandi
 *       400:
 *         description: Noto'g'ri ma'lumot
 *       409:
 *         description: Bu login allaqachon boshqa admin tomonidan ishlatilmoqda
 *       500:
 *         description: Ichki server xatosi
 */
admin.put("/updateAdmin/:id", adminsController.updateAdmin)


/**
 * @swagger
 * /admin/deleteAdmin/{id}:
 *   delete:
 *     summary: adminni o‘chirish
 *     tags: [Admins]
 *     description: ID orqali adminni o‘chirish
 *     parameters:
 *       - in: path
 *         name: id
 *         description: O‘chiriladigan admin ID
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: admin o‘chirildi
 *       400:
 *         description: admin topilmadi
 *       500:
 *         description: Ichki server xatosi
 */
admin.delete("/deleteAdmin/:id", adminsController.deleteAdmin)


module.exports = { admin }
