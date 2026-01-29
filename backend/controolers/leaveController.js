import Leave from '../models/leaveModel.js';

const applyLeave = async (req, res, next) => {
    try {
        const { user_id, leave_type, leave_date, reason, applied_at } = req.body;
        
        // Basic backend validation
        if (!user_id || !leave_date) {
            return res.status(400).json({ message: "Missing required fields" });
        }

        const [result] = await Leave.create({
            user_id,
            leave_type,
            leave_date,
            reason,
            applied_at
        });

        res.status(201).json({ 
            success: true, 
            message: "Leave applied successfully", 
            insertId: result.insertId 
        });
    } catch (error) {
        next(error); // Pass to error middleware
    }
};
export default {
    applyLeave
};