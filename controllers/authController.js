const jwt = require('jsonwebtoken');
const User = require('../models/User');

const JWT_SECRET = process.env.JWT_SECRET;
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '1d';

exports.register = async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) return res.status(400).json({ message: 'Usuario y contraseña requeridos' });
    const exists = await User.findOne({ username });
    if (exists) return res.status(409).json({ message: 'Usuario existente' });
    const user = await User.createFromPassword(username, password);
    res.status(201).json({ id: user._id, username: user.username });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'error de servidor' });
  }
};

exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) return res.status(400).json({ message: 'Usuario y contraseña requeridos' });
    const user = await User.findOne({ username });
    if (!user) return res.status(401).json({ message: 'Credenciales invalidas' });
    const ok = await user.comparePassword(password);
    if (!ok) return res.status(401).json({ message: 'Credenciales invalidas' });
    const token = jwt.sign({ sub: user._id, username: user.username }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
    res.json({ token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'error de servidor' });
  }
};
