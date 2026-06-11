const jwt = require('jsonwebtoken');

/**
 * JWT Authentication Middleware
 * Valideaza token-ul din Authorization header
 */
const auth = (req, res, next) => {
    try {
        const token = req.headers.authorization?.split(' ')[1];

        if (!token) {
            return res.status(401).json({
                success: false,
                message: 'Acces neautorizat - token lipsă'
            });
        }

        // Verifyem token-ul
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        if (error.name === 'TokenExpiredError') {
            return res.status(401).json({
                success: false,
                message: 'Token expirat. Autentificați-vă din nou.'
            });
        }

        return res.status(403).json({
            success: false,
            message: 'Token invalid'
        });
    }
};

module.exports = auth;
