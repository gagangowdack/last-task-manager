import db from '../config/database.js';

const Leave = {
    create: async (data) => {
        const sql = `INSERT INTO user_leaves 
            (user_id, leave_type, leave_date, reason, status, applied_at) 
            VALUES (?, ?, ?, ?, ?, ?)`;
        const values = [
            data.user_id, 
            data.leave_type, 
            data.leave_date, 
            data.reason, 
            data.status || 'Pending', 
            data.applied_at
        ];
        return db.execute(sql, values);
    },

    getAll: async () => {
        return db.execute('SELECT * FROM user_leaves ORDER BY created_at DESC');
    }
};

export default Leave;