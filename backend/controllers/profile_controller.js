const Auth = require('../models/Auth');
const Worker = require('../models/Worker');
const User = require('../models/User');

/**
 * Update authenticated user or worker profile
 */
exports.updateProfile = async (req, res) => {
    try {
        const userID = req.user.id;
        const role = req.user.role;
        const { name, location, address, phone, availability } = req.body;

        // If worker updating profile
        if (role === 'worker') {
            let worker = req.worker || await Worker.findOne({ userID });
            if (!worker) {
                return res.status(404).json({ success: false, message: 'Worker profile not found' });
            }

            if (name !== undefined) worker.name = name;
            if (location !== undefined) worker.location = location;
            if (address !== undefined) worker.address = address;
            if (phone !== undefined) worker.phone = phone;
            if (availability !== undefined) worker.availability = availability;

            await worker.save();

            if (name) {
                await Auth.findByIdAndUpdate(userID, { name });
            }

            return res.status(200).json({
                success: true,
                message: 'Worker profile updated successfully',
                worker
            });
        }

        // If regular customer user updating profile
        if (role === 'user') {
            let user = req.userClient || await User.findOne({ userID });
            if (!user) {
                return res.status(404).json({ success: false, message: 'User profile not found' });
            }

            if (name !== undefined) user.name = name;
            if (phone !== undefined) user.phone = phone;

            if (address !== undefined) {
                if (typeof address === 'object' && address !== null) {
                    user.address = {
                        street: address.street ?? user.address?.street,
                        city: address.city ?? user.address?.city,
                        state: address.state ?? user.address?.state,
                        zipCode: address.zipCode ?? user.address?.zipCode
                    };
                } else if (typeof address === 'string') {
                    user.address = {
                        ...user.address,
                        street: address
                    };
                }
            }

            await user.save();

            if (name) {
                await Auth.findByIdAndUpdate(userID, { name });
            }

            return res.status(200).json({
                success: true,
                message: 'User profile updated successfully',
                user
            });
        }

        // If admin or other role
        if (role === 'admin') {
            if (name) {
                await Auth.findByIdAndUpdate(userID, { name });
            }
            return res.status(200).json({
                success: true,
                message: 'Admin profile updated successfully'
            });
        }

        return res.status(400).json({ success: false, message: 'Unsupported role for profile update' });

    } catch (err) {
        console.error('Error updating profile:', err);
        res.status(500).json({ success: false, message: 'Server error', error: err.message });
    }
};

/**
 * Get authenticated worker's profile with populated services
 */
exports.getProfile = async (req, res) => {
    try {
        const userID = req.user.id;
        const worker = await Worker.findOne({ userID }).populate('services');
        if (!worker) {
            return res.status(404).json({ success: false, message: 'Worker profile not found' });
        }

        res.status(200).json({ success: true, worker });
    } catch (err) {
        console.error('Error fetching worker profile:', err);
        res.status(500).json({ success: false, message: 'Server error', error: err.message });
    }
};

/**
 * Get authenticated user's profile with populated booking details
 */
exports.getUserProfile = async (req, res) => {
    try {
        const userID = req.user.id;
        const user = await User.findOne({ userID }).populate({
            path: 'bookings.serviceId',
            model: 'Service'
        }).populate({
            path: 'bookings.workerId',
            model: 'Worker',
            select: 'name phone location rating'
        });

        if (!user) {
            return res.status(404).json({ success: false, message: 'User profile not found' });
        }

        res.status(200).json({ success: true, user });
    } catch (err) {
        console.error('Error fetching user profile:', err);
        res.status(500).json({ success: false, message: 'Server error', error: err.message });
    }
};
