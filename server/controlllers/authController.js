import { User, Subscription, Plan, Feedback } from "../models/index.js";
import { comparePassword, hashPassword } from "../helpers/authHelper.js";
import JWT from "jsonwebtoken";

const toUserPayload = (user) => ({
  name: user.name,
  email: user.email,
  city: user.city,
  contact: user.contact,
  _id: user.id,
  role: user.role
});

const registerController = async (req, res) => {
  try {
    const { name, email, password, city, contact } = req.body;
    if (!name || !email || !password || !city || !contact) return res.json({ message: "All fields are required" });

    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) return res.status(200).json({ message: "Already a regsitered a user! please login", success: true });

    const hashedPassword = await hashPassword(password);
    const user = await User.create({ name, email, city, contact, password: hashedPassword });

    res.status(200).json({ success: true, message: "user registered successfully", user: { ...toUserPayload(user) } });
  } catch (error) {
    res.status(500).json({ success: false, message: "error in registration", error });
  }
};

const loginController = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(404).json({ success: false, message: "invalid email or password" });

    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(404).json({ success: false, message: "email is not registered" });

    const matchPassword = await comparePassword(password, user.password);
    if (!matchPassword) return res.status(200).json({ success: false, message: "Invalid Password" });

    const token = await JWT.sign({ _id: user.id }, process.env.JWT_SECRET, { expiresIn: "7d" });
    res.status(200).json({ success: true, message: "Login successfully", user: toUserPayload(user), token });
  } catch (err) {
    res.status(500).json({ success: false, message: "Error in login", err });
  }
};

const forgotPasswordController = async (req, res) => {
  try {
    const { email, newPassword } = req.body;
    if (!email || !newPassword) return res.json({ message: "Email and New Password are required" });
    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(404).json({ message: "Wrong Email or Question", success: false });

    user.password = await hashPassword(newPassword);
    await user.save();
    res.status(200).json({ message: "password change successfully", success: true });
  } catch (error) {
    res.status(500).json({ message: "something went wrong", success: false, error });
  }
};

const updateProfileController = async (req, res) => {
  try {
    const { name, password, city, contact } = req.body;
    const user = await User.findByPk(req.user._id);
    if (!user) return res.status(404).json({ success: false, message: "User not found" });
    if (password && password.length < 6) return res.json({ error: "Passsword is required and 6 character long" });

    user.name = name || user.name;
    user.password = password ? await hashPassword(password) : user.password;
    user.contact = contact || user.contact;
    user.city = city || user.city;
    await user.save();

    res.status(200).send({ success: true, message: "Profile Updated SUccessfully", updatedUser: toUserPayload(user) });
  } catch (error) {
    res.status(400).send({ success: false, message: "Error WHile Update profile", error });
  }
};

const testController = (req, res) => res.status(200).json({ message: "routes is required", success: true });

const userCountController = async (req, res) => {
  try {
    const total = await User.count();
    res.status(200).json({ success: true, total });
  } catch (error) {
    res.status(500).json({ success: false, error, message: "Error in total User Count" });
  }
};

const getAllUsersController = async (req, res) => {
  try {
    const users = await User.findAll();
    res.status(200).json({ success: true, users: users.map((u) => ({ ...u.toJSON(), _id: u.id })) });
  } catch (error) {
    res.status(500).json({ success: false, error, message: "Error in getting all users" });
  }
};

const getSubscriptionByUser = async (req, res) => {
  try {
    const subscription = await Subscription.findOne({ where: { userId: req.user._id }, include: [Plan] });
    if (!subscription) return res.status(404).json({ message: "Subscription not found" });
    res.status(200).json({ success: true, subscription });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
};

const getAllSubscriptionByUser = async (req, res) => {
  try {
    const subscription = await Subscription.findAll({ where: { userId: req.user._id }, include: [Plan] });
    res.status(200).json({ success: true, subscription });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
};

const getAllFeedbacksByUser = async (req, res) => {
  try {
    const newFeedback = await Feedback.findAll({ where: { userId: req.user._id }, include: [User] });
    res.status(200).json({ success: true, newFeedback });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
};

export { registerController, loginController, forgotPasswordController, testController, updateProfileController, userCountController, getAllUsersController, getSubscriptionByUser, getAllSubscriptionByUser, getAllFeedbacksByUser };
