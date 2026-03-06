import { Plan, Subscription } from "../models/index.js";

const createplanController = async (req, res) => {
  try {
    const payload = req.body;
    if (!payload.planName || !payload.monthlyPlanAmount || !payload.yearlyPlanAmount) return res.json({ message: "Required fields missing" });

    const existingPlan = await Plan.findOne({ where: { planName: payload.planName } });
    if (existingPlan) return res.status(200).json({ message: "plan already exist", success: true });

    const userPlan = await Plan.create(payload);
    return res.status(201).json({ message: "plan created successfully", success: true, userPlan });
  } catch (error) {
    res.status(500).json({ success: false, message: "error in plan creating", error });
  }
};

const updateplanController = async (req, res) => {
  try {
    const plan = await Plan.findByPk(req.params.planid);
    if (!plan) return res.status(404).json({ success: false, message: "Plan not found" });
    await plan.update(req.body);
    return res.status(200).json({ message: "plan updated successfully", success: true, updateUserPlan: plan });
  } catch (error) {
    res.status(500).json({ success: false, message: "error in plan updating", error });
  }
};

const deleteplanController = async (req, res) => {
  try {
    await Subscription.destroy({ where: { planId: req.params.planid } });
    await Plan.destroy({ where: { id: req.params.planid } });
    return res.status(200).json({ message: "Plan and associated subscriptions deleted successfully", success: true });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Error in plan and subscription deletion", error: error.message });
  }
};

const getAllPlanController = async (req, res) => {
  try {
    const plans = await Plan.findAll();
    return res.status(200).json({ success: true, message: "All plans accessed successfully", plans });
  } catch (err) {
    res.status(500).json({ success: false, message: "error in accessing all plans" });
  }
};

const getPlanController = async (req, res) => {
  try {
    const plan = await Plan.findByPk(req.params.planid);
    return res.status(200).json({ success: true, message: "plan accessed successfully", plan });
  } catch (err) {
    res.status(500).json({ success: false, message: "error in accessing a plan" });
  }
};

const planCountController = async (req, res) => {
  try {
    const total = await Plan.count();
    res.status(200).json({ success: true, total });
  } catch (error) {
    res.status(500).json({ success: false, error, message: "Error in total Plan Count" });
  }
};

export { createplanController, updateplanController, deleteplanController, getAllPlanController, getPlanController, planCountController };
