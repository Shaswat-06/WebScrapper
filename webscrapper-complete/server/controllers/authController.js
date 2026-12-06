const jwt = require('jsonwebtoken');
const User = require('../models/User');
function tokenFor(user) { return jwt.sign({ userId: user._id, email: user.email }, process.env.JWT_SECRET, { expiresIn: '2h' }); }
exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) return res.status(400).json({ success: false, message: 'Name, email, and password are required.' });
    if (await User.exists({ email: email.toLowerCase() })) return res.status(409).json({ success: false, message: 'An account with this email already exists.' });
    const user = await User.create({ name, email, password });
    return res.status(201).json({ success: true, token: tokenFor(user), user: { id: user._id, name: user.name, email: user.email } });
  } catch (error) { return res.status(400).json({ success: false, message: error.message }); }
};
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email: String(email || '').toLowerCase() }).select('+password');
    if (!user || !(await user.comparePassword(password || ''))) return res.status(401).json({ success: false, message: 'Invalid email or password.' });
    return res.json({ success: true, token: tokenFor(user), user: { id: user._id, name: user.name, email: user.email } });
  } catch { return res.status(500).json({ success: false, message: 'Login could not be completed.' }); }
};
