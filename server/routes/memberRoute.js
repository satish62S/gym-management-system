import express from "express";
import { requireSignIn } from "../Middlewares/authMiddleware.js";
import { createMember, getMembers, getMemberById, updateMember, deleteMember, membershipWarnings } from "../controlllers/memberController.js";

const router = express.Router();
router.post("/create-member", requireSignIn, createMember);
router.get("/getall-member", requireSignIn, getMembers);
router.get("/get-member/:id", requireSignIn, getMemberById);
router.put("/update-member/:id", requireSignIn, updateMember);
router.delete("/delete-member/:id", requireSignIn, deleteMember);
router.get("/membership-warnings", requireSignIn, membershipWarnings);

export default router;
