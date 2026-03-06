import express from "express";
import { requireSignIn } from "../Middlewares/authMiddleware.js";
import { createPayment, paymentGatewayReady, financeDashboard, dashboardAnalytics } from "../controlllers/paymentController.js";

const router = express.Router();
router.post("/create-payment", requireSignIn, createPayment);
router.post("/verify-gateway", requireSignIn, paymentGatewayReady);
router.get("/finance-dashboard", requireSignIn, financeDashboard);
router.get("/analytics-dashboard", requireSignIn, dashboardAnalytics);

export default router;
