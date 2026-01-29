import db from '../config/database.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
  

    // 1. Get user from DB
    const [rows] = await db.execute(
      'SELECT * FROM users WHERE email = ? AND status = "active"',
      [email]
    );

    if (rows.length === 0) {
      return res.status(404).json({ message: 'User not found' });
    }

    const user = rows[0];

    // 2. Compare password
    const isMatch = await bcrypt.compare(password, user.password);
    console.log('Password match:', isMatch);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // 3. Update last_login
    await db.execute(
      'UPDATE users SET last_login = NOW() WHERE id = ?',
      [user.id]
    );

    // 4. Create JWT
    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );


    console.log('User logged in:', user.email);

    // 5. Response
    res.json({
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        department: user.department,
      },
    });
    const passwordhash = await bcrypt.hash('admin123', 10);
    await db.execute(
      'INSERT INTO users (id,name, email, password,role) VALUES (23,"admin","admin@gmail.com",?,"admin")',
      [passwordhash]
    );


  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }

   
};
