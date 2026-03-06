import express from "express";
import { requireSignIn } from "../Middlewares/authMiddleware.js";
import { createTrainer, getTrainers, updateTrainer, deleteTrainer, assignTrainerToMember } from "../controlllers/trainerController.js";

const router = express.Router();
router.post("/create-trainer", requireSignIn, createTrainer);
router.get("/getall-trainer", requireSignIn, getTrainers);
router.put("/update-trainer/:id", requireSignIn, updateTrainer);
router.delete("/delete-trainer/:id", requireSignIn, deleteTrainer);
router.post("/assign-member", requireSignIn, assignTrainerToMember);

export default router;
