    const { Router } = require("express");
    const customerAddress = Router();
    const customerAddressController = require("../controllers/customerAddress.controller");

    /**
     * @swagger
     * tags:
     *   name: CustomerAddress
     *   description: Mijoz manzillarini boshqarish API endpointlari
     */

    /**
     * @swagger
     * /customer-address/create:
     *   post:
     *     summary: Yangi mijoz manzilini qo‘shish
     *     tags: [CustomerAddress]
     *     description: Customer address yaratish (PostgreSQL)
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             type: object
     *             required:
     *               - customer_id
     *               - name
     *               - region_id
     *               - district_id
     *               - street
     *               - house
     *             properties:
     *               customer_id:
     *                 type: integer
     *               name:
     *                 type: string
     *               region_id:
     *                 type: integer
     *               district_id:
     *                 type: integer
     *               street:
     *                 type: string
     *               house:
     *                 type: string
     *               flat:
     *                 type: integer
     *               location:
     *                 type: string
     *               post_index:
     *                 type: string
     *               info:
     *                 type: string
     *     responses:
     *       201:
     *         description: Manzil muvaffaqiyatli yaratildi
     *       400:
     *         description: Validatsiya xatosi
     *       500:
     *         description: Ichki server xatosi
     */
    customerAddress.post(
    "/create",
    customerAddressController.createCustomerAddress
    );

    /**
     * @swagger
     * /customer-address/getAll:
     *   get:
     *     summary: Barcha mijoz manzillarini olish
     *     tags: [CustomerAddress]
     *     responses:
     *       200:
     *         description: Manzillar ro‘yxati qaytarildi
     *       500:
     *         description: Ichki server xatosi
     */
    customerAddress.get(
    "/getAll",
    customerAddressController.getCustomerAddresses
    );

    /**
     * @swagger
     * /customer-address/search-customer-addresses:
     *   get:
     *     summary: customer-addresni qidirish
     *     tags: [CustomerAddress]
     *     description: ko'cha bilan qidirish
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
    customerAddress.get("/search-customer-addresses", customerAddressController.searchCustomerAddress)

    /**
     * @swagger
     * /customer-address/getById/{id}:
     *   get:
     *     summary: ID bo‘yicha bitta manzilni olish
     *     tags: [CustomerAddress]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *     responses:
     *       200:
     *         description: Manzil topildi
     *       404:
     *         description: Manzil topilmadi
     *       500:
     *         description: Ichki server xatosi
     */
    customerAddress.get(
    "/getById/:id",
    customerAddressController.getCustomerAddressById
    );

    /**
     * @swagger
     * /customer-address/update/{id}:
     *   put:
     *     summary: Mijoz manzilini yangilash
     *     tags: [CustomerAddress]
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
     *               region_id:
     *                 type: integer
     *               district_id:
     *                 type: integer
     *               street:
     *                 type: string
     *               house:
     *                 type: string
     *               flat:
     *                 type: integer
     *               location:
     *                 type: string
     *               post_index:
     *                 type: string
     *               info:
     *                 type: string
     *     responses:
     *       200:
     *         description: Manzil yangilandi
     *       400:
     *         description: Noto‘g‘ri ma’lumot
     *       500:
     *         description: Ichki server xatosi
     */
    customerAddress.put(
    "/update/:id",
    customerAddressController.updateCustomerAddress
    );

    /**
     * @swagger
     * /customer-address/delete/{id}:
     *   delete:
     *     summary: Mijoz manzilini o‘chirish
     *     tags: [CustomerAddress]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *     responses:
     *       200:
     *         description: Manzil o‘chirildi
     *       404:
     *         description: Manzil topilmadi
     *       500:
     *         description: Ichki server xatosi
     */
    customerAddress.delete(
    "/delete/:id",
    customerAddressController.deleteCustomerAddress
    );

    module.exports = { customerAddress };
