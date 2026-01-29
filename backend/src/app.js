import express from "express";
import cors from "cors";
import authRoutes from "../routes/auth.routes.js";
import attendanceRoutes from "../routes/attendance.routes.js";
import breakRoutes from "../routes/break.routes.js";  
import departmentsRoutes from "../routes/departments.routes.js";  
import notificationsRoutes from "../routes/notifications.routes.js";
import tasksRoutes from "../routes/tasks.routes.js";
import usersRoutes from '../routes/users.routes.js';
import leaveRoutes from '../routes/leaveRoutes.js';
import errorHandler from '../middlewares/errorHandler.js';

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("API is running 🚀");
});

app.use("/api/auth", authRoutes);
app.use("/api/attendance", attendanceRoutes);
app.use("/api/breaks", breakRoutes);
app.use("/api/departments", departmentsRoutes);
app.use("/api/notifications", notificationsRoutes);
app.use("/api/tasks", tasksRoutes);
app.use('/api/users', usersRoutes);
app.use('/api/leaves', leaveRoutes);

export default app;
