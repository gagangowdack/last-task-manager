import express from "express";
const router = express.Router();
import {getNotifications} from "../controolers/notifications.controller.js";
import { protect } from "../middlewares/auth.middleware.js";

router.get("/", getNotifications);

export default router;
