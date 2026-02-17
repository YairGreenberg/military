// server/src/controllers/auth.controller.js
import jwt from 'jsonwebtoken';

export const adminLogin = async (req, res) => {
  try {
    const { password } = req.body;
    const adminPassword = process.env.ADMIN_PASSWORD;

    if (!password || password !== adminPassword) {
      return res.status(401).json({ error: 'Unauthorized: Incorrect password' });
    }

    // Generate JWT token valid for 2 hours
    const token = jwt.sign(
      { role: 'admin' }, 
      process.env.JWT_SECRET, 
      { expiresIn: '2h' }
    );

    res.json({ success: true, token });
  } catch (error) {
    res.status(500).json({ error: 'Authentication failed' });
  }
};