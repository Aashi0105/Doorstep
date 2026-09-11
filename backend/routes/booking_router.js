const express = require('express');
const router = express.Router();
const bookingController = require('../controllers/booking_controller');
const authorize = require('../middleware/auth');

/**
 * @openapi
 * /booking/book/{id}:
 *   post:
 *     summary: Book a service by ID (Customer only)
 *     tags: [Bookings]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               date:
 *                 type: string
 *                 format: date-time
 *               workerId:
 *                 type: string
 *     responses:
 *       201:
 *         description: Booking confirmed
 */
router.post('/book/:id', authorize('user'), bookingController.bookService);

/**
 * @openapi
 * /booking/my-bookings:
 *   get:
 *     summary: Get all bookings for authenticated customer
 *     tags: [Bookings]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Customer bookings list
 */
router.get('/my-bookings', authorize('user'), bookingController.myBookings);

/**
 * @openapi
 * /booking/cancel/{id}:
 *   put:
 *     summary: Cancel a pending booking (Customer only)
 *     tags: [Bookings]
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
 *         description: Booking status set to Cancelled
 */
router.put('/cancel/:id', authorize('user'), bookingController.cancelBookingStatus);

/**
 * @openapi
 * /booking/delete/{id}:
 *   delete:
 *     summary: Remove a booking from customer history
 *     tags: [Bookings]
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
 *         description: Booking removed
 */
router.delete('/delete/:id', authorize('user'), bookingController.deleteBooking);

/**
 * @openapi
 * /booking/worker-bookings:
 *   get:
 *     summary: Get all bookings assigned to authenticated worker
 *     tags: [Bookings]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Worker assigned bookings list
 */
router.get('/worker-bookings', authorize('worker'), bookingController.workerBookings);

/**
 * @openapi
 * /booking/accept/{id}:
 *   post:
 *     summary: Accept a pending booking (Worker only)
 *     tags: [Bookings]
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
 *         description: Booking confirmed
 */
router.post('/accept/:id', authorize('worker'), bookingController.acceptBooking);

/**
 * @openapi
 * /booking/complete/{id}:
 *   post:
 *     summary: Mark confirmed booking as completed (Worker only)
 *     tags: [Bookings]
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
 *         description: Booking marked completed
 */
router.post('/complete/:id', authorize('worker'), bookingController.completeBooking);

/**
 * @openapi
 * /booking/test:
 *   get:
 *     summary: Verify booking associations
 *     tags: [Bookings]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Health / debug data
 */
router.get('/test', authorize('worker', 'user'), bookingController.test);

module.exports = router;
