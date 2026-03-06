import { User, Plan, Subscription } from "../models/index.js";

const createSubscriptionPlanController = async (req, res) => {
  try {
    const { userName, planType, planAmount, planId } = req.body;
    if (!userName || !planType) return res.json({ message: "Username and plan type are required" });

    const userId = req.user._id;
    const user = await User.findByPk(userId);
    const plan = await Plan.findByPk(planId);
    if (!user) return res.status(400).json({ message: "User not found", success: false });
    if (!plan) return res.status(400).json({ message: "Plan not found", success: false });

    const existingSubscription = await Subscription.findOne({ where: { userId } });
    if (existingSubscription) return res.json({ message: "You already have an active subscription", success: false });

    const newSubscription = await Subscription.create({ userName, planType, planAmount, planId, userId });
    return res.status(200).json({ message: "Subscription created successfully", success: true, newSubscription });
  } catch (error) {
    res.status(500).json({ success: false, message: "Error in subscription", error });
  }
};

const getAllSubscriptionsController = async (req, res) => {
  try {
    const subscriptions = await Subscription.findAll({ include: [User, Plan] });
    return res.status(200).json({ success: true, subscriptions });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Internal server error || error in getting subscription" });
  }
};

const getSubscriptionController = async (req, res) => {
  try {
    const subscription = await Subscription.findByPk(req.params.id, { include: [User, Plan] });
    if (!subscription) return res.status(404).json({ success: false, message: "Subscription not found" });
    return res.status(200).json({ success: true, subscription });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Internal server error || Error getting subscription:" });
  }
};

const updateSubscriptionController = async (req, res) => {
  try {
    const subscription = await Subscription.findByPk(req.params.id);
    if (!subscription) return res.status(404).json({ success: false, message: "Subscription not found" });
    await subscription.update(req.body);
    return res.status(200).json({ success: true, message: "Subscription updated successfully", subscription });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Internal server error || erroe in updating subscription" });
  }
};

const deleteSubscriptionController = async (req, res) => {
  try {
    const deleted = await Subscription.destroy({ where: { id: req.params.id } });
    if (!deleted) return res.status(404).json({ success: false, message: "Subscription not found" });
    return res.status(200).json({ success: true, message: "Subscription deleted successfully" });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Internal server error Error deleting subscription" });
  }
};

const subscriptionCountController = async (req, res) => {
  try {
    const total = await Subscription.count();
    res.status(200).json({ success: true, total });
  } catch (error) {
    res.status(500).json({ success: false, error, message: "Error in total User Count" });
  }
};

export { createSubscriptionPlanController, updateSubscriptionController, getAllSubscriptionsController, getSubscriptionController, deleteSubscriptionController, subscriptionCountController };
