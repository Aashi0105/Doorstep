const express = require('express');
const controller = require("../controllers/profile_controller");
const authorize = require('../middleware/auth');

const router = express.Router();

/**
 * @openapi
 * /profile/my:
 *   get:
 *     summary: Retrieve profile for authenticated worker
 *     tags: [Profile]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Worker profile details
 */
router.get('/my', authorize('worker'), controller.getProfile);

/**
 * @openapi
 * /profile/my-user:
 *   get:
 *     summary: Retrieve profile and booking history for authenticated customer
 *     tags: [Profile]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Customer profile with bookings
 */
router.get('/my-user', authorize('user'), controller.getUserProfile);

/**
 * @openapi
 * /profile/update:
 *   post:
 *     summary: Update profile details for authenticated user or worker
 *     tags: [Profile]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               phone:
 *                 type: string
 *               address:
 *                 type: string
 *               location:
 *                 type: string
 *               availability:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: Profile updated successfully
 */
router.post('/update', authorize('user', 'worker', 'contractor', 'admin'), controller.updateProfile);

module.exports = router;
