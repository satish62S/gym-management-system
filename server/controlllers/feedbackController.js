import { Feedback, User } from "../models/index.js";

const getAllFeedbacks = async (req, res) => {
  try {
    const feedbacks = await Feedback.findAll({ include: [User] });
    return res.status(200).json({ success: true, message: "All feedbacks accessed successfully", feedbacks });
  } catch (err) {
    res.status(500).json({ message: "Server Error", success: false });
  }
};

const createFeedback = async (req, res) => {
  try {
    const userId = req.user._id;
    const { message, rating } = req.body;
    const existingFeedback = await Feedback.findOne({ where: { userId } });
    if (existingFeedback) return res.status(400).json({ message: "Feedback already exists. Please go to your profile, delete it, and try again", success: false });
    await Feedback.create({ userId, message, rating });
    res.status(201).json({ message: "Feedback submitted successfully", success: true });
  } catch (err) {
    res.status(500).json({ message: "Server Error", success: false });
  }
};

const getFeedbackById = async (req, res) => {
  try {
    const feedback = await Feedback.findByPk(req.params.id, { include: [User] });
    if (!feedback) return res.json({ message: "Feedback not found", success: false });
    return res.status(200).json({ success: true, message: "feedback accessed successfully", feedback });
  } catch (err) {
    res.status(500).json({ message: "Server Error", success: false });
  }
};

const updateFeedbackById = async (req, res) => {
  try {
    const { id } = req.params;
    const updatedFeedback = await Feedback.findByPk(id);
    if (!updatedFeedback) return res.status(404).json({ message: "Feedback not found", success: false });
    await updatedFeedback.update({ message: req.body.message, rating: req.body.rating });
    return res.status(200).json({ success: true, message: "feedback updated successfully", updatedFeedback });
  } catch (err) {
    res.status(500).json({ message: "Server Error", success: false });
  }
};

const deleteFeedbackById = async (req, res) => {
  try {
    const deleted = await Feedback.destroy({ where: { id: req.params.id } });
    if (!deleted) return res.status(404).json({ message: "Feedback not found", success: false });
    return res.status(200).json({ message: "Feedback deleted successfully", success: true });
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
};

const feedbackCountController = async (req, res) => {
  try {
    const total = await Feedback.count();
    return res.status(200).json({ success: true, total });
  } catch (error) {
    res.status(500).json({ success: false, error, message: "Error in total Feedback Count" });
  }
};

export { getAllFeedbacks, createFeedback, deleteFeedbackById, updateFeedbackById, getFeedbackById, feedbackCountController };
