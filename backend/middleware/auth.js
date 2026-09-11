const { verifyToken } = require('../utils/jwt');
const Worker = require('../models/Worker');
const User = require('../models/User');

const authMiddleware = (...roles) => async (req, res, next) => {
    const authHeader = req.headers.authorization;
    const token = authHeader && authHeader.startsWith('Bearer ')
        ? authHeader.split(' ')[1]
        : authHeader; // Support both "Bearer <token>" and raw token

    if (!token) {
        return res.status(401).json({ success: false, message: 'Unauthorized: No token provided' });
    }

    try {
        const decoded = verifyToken(token);
        req.user = decoded;

        if (decoded.role === 'worker') {
            req.worker = await Worker.findOne({ userID: decoded.id });
        } else if (decoded.role === 'user') {
            req.userClient = await User.findOne({ userID: decoded.id });
        }

        if (roles.length && !roles.includes(decoded.role)) {
            return res.status(403).json({ success: false, message: 'Access Denied: Insufficient permissions' });
        }

        next();
    } catch (err) {
        return res.status(401).json({ success: false, message: 'Invalid or expired authentication token' });
    }
};

module.exports = authMiddleware;
