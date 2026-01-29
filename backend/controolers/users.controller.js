import db from '../config/database.js';

export const updateProfile = async (req, res) => {
  try {
    const userId = req.user.id; // from JWT
    const { name, email, phone, address } = req.body;

    // basic validation
    if (!name || !email) {
      return res.status(400).json({ message: 'Name and email are required' });
    }

    // update query
    await db.execute(
      `UPDATE users 
       SET name = ?, email = ?, phone = ?, address = ?
       WHERE id = ?`,
      [name, email, phone, address, userId]
    );

    // fetch updated user
    const [rows] = await db.execute(
      `SELECT id,name, email, phone, address 
       FROM users WHERE id = ?`,
      [userId]
    );

    res.json({
      message: 'Profile updated successfully',
      user: rows[0],
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};
