const Service = require('../models/Service');
const Worker = require('../models/Worker');
const mongoose = require('mongoose');

/**
 * Add a new service offering (Worker only)
 */
exports.addService = async (req, res) => {
    let session = null;
    let useTransaction = false;

    try {
        session = await mongoose.startSession();
        session.startTransaction();
        useTransaction = true;
    } catch (sessionErr) {
        // Standalone MongoDB without replica set does not support multi-document transactions
        session = null;
        useTransaction = false;
    }

    try {
        let { serviceName, description, price, duration, available } = req.body;

        // Validate input
        if (!serviceName || !description || price === undefined) {
            if (useTransaction) {
                await session.abortTransaction();
                session.endSession();
            }
            return res.status(400).json({ success: false, message: 'Missing required fields: serviceName, description, and price are required.' });
        }

        if (typeof price !== 'number') price = parseFloat(price);
        if (duration !== undefined && typeof duration !== 'number') duration = parseInt(duration, 10);

        if (!req.worker) {
            if (useTransaction) {
                await session.abortTransaction();
                session.endSession();
            }
            return res.status(403).json({ success: false, message: 'Only registered workers can create services.' });
        }

        // Check if worker exists
        const workerQuery = Worker.findById(req.worker._id);
        const worker = useTransaction ? await workerQuery.session(session) : await workerQuery;
        if (!worker) {
            if (useTransaction) {
                await session.abortTransaction();
                session.endSession();
            }
            return res.status(404).json({ success: false, message: 'Worker profile not found.' });
        }

        // Create new service
        const newService = new Service({
            serviceName,
            description,
            price,
            duration: duration || 60,
            available: available !== undefined ? available : true
        });

        // Save service
        const savedService = useTransaction ? await newService.save({ session }) : await newService.save();

        // Update worker's service list
        worker.services.push(savedService._id);
        if (useTransaction) {
            await worker.save({ session });
            await session.commitTransaction();
            session.endSession();
        } else {
            await worker.save();
        }

        return res.status(201).json({
            success: true,
            message: 'Service added successfully!',
            service: savedService,
        });

    } catch (error) {
        if (useTransaction && session) {
            try {
                await session.abortTransaction();
                session.endSession();
            } catch (abortErr) {
                // Silent catch on session abort
            }
        }

        console.error('Error adding service:', error);
        return res.status(500).json({ success: false, message: 'Error adding service.', error: error.message });
    }
};

/**
 * Update an existing service (Owner Worker or Admin)
 */
exports.updateService = async (req, res) => {
    try {
        const serviceID = req.params.id;
        const isAdmin = req.user && req.user.role === 'admin';

        if (!req.worker && !isAdmin) {
            return res.status(403).json({ success: false, message: 'You are not authorized to update services.' });
        }

        // If worker, ensure the service belongs to this worker
        if (!isAdmin) {
            const ownsService = req.worker.services && req.worker.services.some(
                id => id.toString() === serviceID.toString()
            );
            if (!ownsService) {
                return res.status(403).json({ success: false, message: 'You are not authorized to update this service.' });
            }
        }

        let { serviceName, description, price, duration, available } = req.body;

        const service = await Service.findById(serviceID);
        if (!service) {
            return res.status(404).json({ success: false, message: 'Service not found.' });
        }

        if (serviceName !== undefined) service.serviceName = serviceName;
        if (description !== undefined) service.description = description;
        if (price !== undefined) service.price = typeof price === 'number' ? price : parseFloat(price);
        if (duration !== undefined) service.duration = typeof duration === 'number' ? duration : parseInt(duration, 10);
        if (available !== undefined) service.available = available;

        const updatedService = await service.save();

        return res.status(200).json({
            success: true,
            message: 'Service updated successfully!',
            service: updatedService
        });
    } catch (error) {
        console.error('Error updating service:', error);
        return res.status(500).json({ success: false, message: 'Error updating service.', error: error.message });
    }
};

/**
 * Fetch services belonging to authenticated worker
 */
exports.myServices = async (req, res) => {
    try {
        if (!req.worker) {
            return res.status(403).json({ success: false, message: 'Worker profile required.' });
        }

        const worker = await Worker.findById(req.worker._id).populate('services');
        if (!worker) {
            return res.status(404).json({ success: false, message: 'Worker not found.' });
        }

        return res.status(200).json({
            success: true,
            serviceCount: worker.services.length,
            services: worker.services,
        });
    } catch (error) {
        console.error('Error fetching services:', error);
        return res.status(500).json({ success: false, message: 'Error fetching services.', error: error.message });
    }
};

/**
 * Delete service offering (Owner Worker or Admin)
 */
exports.deleteService = async (req, res) => {
    try {
        const serviceID = req.params.id;
        const isAdmin = req.user && req.user.role === 'admin';
        const isWorkerOwner = req.worker && req.worker.services && req.worker.services.some(
            id => id.toString() === serviceID.toString()
        );

        if (!isAdmin && !isWorkerOwner) {
            return res.status(403).json({ success: false, message: 'You are not authorized to delete this service.' });
        }

        const service = await Service.findById(serviceID);
        if (!service) {
            return res.status(404).json({ success: false, message: 'Service not found.' });
        }

        // Clean up references in all Workers
        await Worker.updateMany(
            { services: serviceID },
            { $pull: { services: serviceID } }
        );

        await Service.findByIdAndDelete(serviceID);

        return res.status(200).json({
            success: true,
            message: 'Service deleted successfully!'
        });
    } catch (error) {
        console.error('Error deleting service:', error);
        return res.status(500).json({ success: false, message: 'Error deleting service.', error: error.message });
    }
};

/**
 * Get all available services (Public)
 */
exports.getService = async (req, res) => {
    try {
        const allServices = await Service.find({ available: true });

        return res.status(200).json({
            success: true,
            count: allServices.length,
            services: allServices
        });
    } catch (error) {
        console.error('Error fetching services:', error);
        return res.status(500).json({ success: false, message: 'Error fetching services.', error: error.message });
    }
};

/**
 * Search services by name (Public)
 */
exports.searchServiceByName = async (req, res) => {
    try {
        const { query } = req.query;

        if (!query || !query.trim()) {
            return res.status(400).json({ success: false, message: 'Search query is required' });
        }

        const services = await Service.find({
            serviceName: { $regex: query.trim(), $options: 'i' },
            available: true
        });

        return res.status(200).json({
            success: true,
            count: services.length,
            services
        });
    } catch (error) {
        console.error('Error searching services:', error);
        return res.status(500).json({ success: false, message: 'Internal server error', error: error.message });
    }
};
