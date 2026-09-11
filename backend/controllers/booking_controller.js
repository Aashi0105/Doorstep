const User = require('../models/User');
const Worker = require('../models/Worker');
const Service = require('../models/Service');

/**
 * Book a service (Customer User)
 */
exports.bookService = async (req, res) => {
    try {
        const serviceId = req.params.id;
        const user = req.userClient || await User.findOne({ userID: req.user.id });

        if (!user) {
            return res.status(404).json({ success: false, message: "Customer profile not found." });
        }

        const service = await Service.findById(serviceId);
        if (!service) {
            return res.status(404).json({ success: false, message: "Service not found." });
        }

        // Find assigned worker from request body or by service offering
        let workerId = req.body?.workerId;
        let worker = null;

        if (workerId) {
            worker = await Worker.findById(workerId);
        } else {
            worker = await Worker.findOne({ services: serviceId, availability: true });
            if (!worker) {
                // Fallback to any worker offering the service
                worker = await Worker.findOne({ services: serviceId });
            }
        }

        if (!worker) {
            return res.status(400).json({
                success: false,
                message: "No provider is currently registered for this service. Please check back later."
            });
        }

        // Add booking to user's bookings array
        const newBooking = {
            serviceId: service._id,
            workerId: worker._id,
            date: req.body?.date ? new Date(req.body.date) : new Date(),
            status: "Pending"
        };

        user.bookings.push(newBooking);
        await user.save();

        const createdBooking = user.bookings[user.bookings.length - 1];

        res.status(201).json({
            success: true,
            message: "Service booked successfully!",
            booking: createdBooking,
            service: {
                name: service.serviceName,
                price: service.price,
                duration: service.duration
            },
            worker: {
                name: worker.name,
                phone: worker.phone
            }
        });

    } catch (error) {
        console.error('Error booking service:', error);
        res.status(500).json({ success: false, message: "Internal server error", error: error.message });
    }
};

/**
 * Get customer's booking history
 */
exports.myBookings = async (req, res) => {
    try {
        const user = await User.findOne({ userID: req.user.id })
            .populate({
                path: 'bookings.serviceId',
                model: 'Service'
            })
            .populate({
                path: 'bookings.workerId',
                model: 'Worker',
                select: 'name phone location rating'
            });

        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" });
        }

        res.status(200).json({
            success: true,
            totalBookings: user.bookings.length,
            bookings: user.bookings
        });
    } catch (error) {
        console.error('Error fetching bookings:', error);
        res.status(500).json({ success: false, message: "Internal server error", error: error.message });
    }
};

/**
 * Worker: Get all bookings assigned to this worker
 */
exports.workerBookings = async (req, res) => {
    try {
        const workerId = req.worker?._id;
        if (!workerId) {
            return res.status(403).json({ success: false, message: "Worker profile not found." });
        }

        const users = await User.find({ "bookings.workerId": workerId })
            .populate('bookings.serviceId')
            .select('name phone address bookings');

        const assignedBookings = [];
        users.forEach(u => {
            u.bookings.forEach(b => {
                if (b.workerId && b.workerId.toString() === workerId.toString()) {
                    assignedBookings.push({
                        _id: b._id,
                        customerName: u.name,
                        customerPhone: u.phone,
                        customerAddress: u.address,
                        service: b.serviceId,
                        date: b.date,
                        status: b.status,
                        acceptedAt: b.acceptedAt,
                        completedAt: b.completedAt
                    });
                }
            });
        });

        res.status(200).json({
            success: true,
            total: assignedBookings.length,
            bookings: assignedBookings
        });
    } catch (error) {
        console.error('Error fetching worker bookings:', error);
        res.status(500).json({ success: false, message: "Internal server error", error: error.message });
    }
};

/**
 * Cancel booking status (Customer)
 */
exports.cancelBookingStatus = async (req, res) => {
    const bookingId = req.params.id;

    try {
        const user = await User.findOne({ userID: req.user.id });
        if (!user) return res.status(404).json({ success: false, message: "User not found" });

        const booking = user.bookings.find(b => b._id.toString() === bookingId.toString());
        if (!booking) return res.status(404).json({ success: false, message: "Booking not found" });

        if (booking.status === 'Completed') {
            return res.status(400).json({ success: false, message: "Cannot cancel an already completed booking." });
        }

        booking.status = "Cancelled";
        await user.save();

        res.status(200).json({ success: true, message: "Booking cancelled successfully", booking });
    } catch (error) {
        console.error('Error cancelling booking:', error);
        res.status(500).json({ success: false, message: "Internal server error", error: error.message });
    }
};

/**
 * Delete booking from list (Customer)
 */
exports.deleteBooking = async (req, res) => {
    const bookingId = req.params.id;

    try {
        const user = await User.findOne({ userID: req.user.id });
        if (!user) return res.status(404).json({ success: false, message: "User not found" });

        const bookingIndex = user.bookings.findIndex(b => b._id.toString() === bookingId.toString());
        if (bookingIndex === -1) return res.status(404).json({ success: false, message: "Booking not found" });

        user.bookings.splice(bookingIndex, 1);
        await user.save();

        res.status(200).json({ success: true, message: "Booking deleted successfully" });
    } catch (error) {
        console.error('Error deleting booking:', error);
        res.status(500).json({ success: false, message: "Internal server error", error: error.message });
    }
};

/**
 * Accept a booking (Worker)
 */
exports.acceptBooking = async (req, res) => {
    const bookingId = req.params.id;
    const workerId = req.worker?._id;

    if (!workerId) {
        return res.status(403).json({ success: false, message: "Worker authorization required" });
    }

    try {
        const user = await User.findOne({ "bookings._id": bookingId });
        if (!user) return res.status(404).json({ success: false, message: "Booking not found" });

        const booking = user.bookings.find(b => b._id.toString() === bookingId.toString());
        if (!booking) return res.status(404).json({ success: false, message: "Booking not found" });

        if (booking.workerId.toString() !== workerId.toString()) {
            return res.status(403).json({ success: false, message: "You are not assigned to this booking" });
        }

        booking.status = "Confirmed";
        booking.acceptedAt = new Date();
        await user.save();

        res.json({ success: true, message: "Booking accepted successfully", booking });
    } catch (error) {
        console.error('Error accepting booking:', error);
        res.status(500).json({ success: false, message: "Internal server error", error: error.message });
    }
};

/**
 * Mark booking completed (Worker)
 */
exports.completeBooking = async (req, res) => {
    const bookingId = req.params.id;
    const workerId = req.worker?._id;

    if (!workerId) {
        return res.status(403).json({ success: false, message: "Worker authorization required" });
    }

    try {
        const user = await User.findOne({ "bookings._id": bookingId });
        if (!user) return res.status(404).json({ success: false, message: "Booking not found" });

        const booking = user.bookings.find(b => b._id.toString() === bookingId.toString());
        if (!booking) return res.status(404).json({ success: false, message: "Booking not found" });

        if (booking.workerId.toString() !== workerId.toString()) {
            return res.status(403).json({ success: false, message: "You are not assigned to this booking" });
        }

        if (booking.status !== "Confirmed") {
            return res.status(400).json({ success: false, message: "Booking must be in Confirmed status before completing" });
        }

        booking.status = "Completed";
        booking.completedAt = new Date();
        await user.save();

        const worker = await Worker.findById(workerId);
        if (worker) {
            worker.completedBookings = (worker.completedBookings || 0) + 1;
            await worker.save();
        }

        res.json({ success: true, message: "Booking completed successfully", booking });
    } catch (error) {
        console.error('Error completing booking:', error);
        res.status(500).json({ success: false, message: "Internal server error", error: error.message });
    }
};

/**
 * Health / debug test endpoint
 */
exports.test = async (req, res) => {
    try {
        const userID = req.user.id;
        const user = await User.findOne({ userID }).populate('bookings.serviceId bookings.workerId');
        res.json({ success: true, message: "User found", user });
    } catch (error) {
        res.status(500).json({ success: false, message: "Error in test route", error: error.message });
    }
};
