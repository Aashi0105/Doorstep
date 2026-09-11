const express = require('express');
const controller = require("../controllers/service_controller");
const authorize = require('../middleware/auth');

const router = express.Router();

/**
 * @openapi
 * /service/all:
 *   get:
 *     summary: Retrieve all available services
 *     tags: [Services]
 *     responses:
 *       200:
 *         description: List of active services
 */
router.get('/all', controller.getService);

/**
 * @openapi
 * /service/search:
 *   get:
 *     summary: Search services by name
 *     tags: [Services]
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Matching services
 */
router.get('/search', controller.searchServiceByName);

/**
 * @openapi
 * /service/my:
 *   get:
 *     summary: Get services created by the authenticated worker
 *     tags: [Services]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Worker services list
 */
router.get('/my', authorize('worker'), controller.myServices);

/**
 * @openapi
 * /service/add:
 *   post:
 *     summary: Add a new service offering (Worker only)
 *     tags: [Services]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [serviceName, description, price]
 *             properties:
 *               serviceName:
 *                 type: string
 *               description:
 *                 type: string
 *               price:
 *                 type: number
 *               duration:
 *                 type: number
 *               available:
 *                 type: boolean
 *     responses:
 *       201:
 *         description: Service created and linked to worker
 */
router.post('/add', authorize('worker'), controller.addService);

/**
 * @openapi
 * /service/update/{id}:
 *   put:
 *     summary: Update an existing service
 *     tags: [Services]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Service updated
 */
router.put('/update/:id', authorize('worker'), controller.updateService);

/**
 * @openapi
 * /service/delete/{id}:
 *   delete:
 *     summary: Delete a service (Worker owner or Admin)
 *     tags: [Services]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Service deleted
 */
router.delete('/delete/:id', authorize('worker', 'admin'), controller.deleteService);

module.exports = router;