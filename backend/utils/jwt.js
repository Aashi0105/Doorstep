const jwt = require('jsonwebtoken');

const getSecret = () => process.env.JWT_SECRET || 'doorstep_dev_fallback_secret_key_32_chars';

const generateToken = (id, role) => {
  return jwt.sign(
    { id: id ? id.toString() : '', role },
    getSecret(),
    { expiresIn: '1d' }
  );
};

const verifyToken = (token) => {
  return jwt.verify(token, getSecret());
};

module.exports = { generateToken, verifyToken };
