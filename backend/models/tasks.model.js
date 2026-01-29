import db from '../config/database.js';

export const getAlltasks = async () => {
  const query = "SELECT * FROM tasks";
  const [rows] = await db.query(query);
  return rows
};
