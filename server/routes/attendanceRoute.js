import express from "express";
import { requireSignIn } from "../Middlewares/authMiddleware.js";
import { checkInByQr, attendanceToday } from "../controlllers/attendanceController.js";

const router = express.Router();
router.post("/checkin", requireSignIn, checkInByQr);
router.get("/today", requireSignIn, attendanceToday);

export default router;
