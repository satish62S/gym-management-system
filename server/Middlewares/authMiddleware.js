import JWT from "jsonwebtoken";
import { User, Subscription } from "../models/index.js";

const requireSignIn = async (req, res, next) => {
  try {
    const decode = JWT.verify(req.headers.authorization, process.env.JWT_SECRET);
    req.user = decode;
    next();
  } catch (err) {
    res.json(err);
  }
};

const isAdmin = async (req, res, next) => {
  try {
    const user = await User.findByPk(req.user._id);
    if (!user || user.role !== 1) {
      return res.status(401).json({ success: false, message: "unAuthorized Access" });
    }
    next();
  } catch (error) {
    res.status(401).json({ success: false, error, message: "Error in admin middleware" });
  }
};

const isSubscribed = async (req, res, next) => {
  try {
    const subscription = await Subscription.findOne({ where: { userId: req.user._id } });
    if (!subscription) return res.status(403).json({ success: false, message: "You need an active subscription to perform this action" });
    next();
  } catch (error) {
    return res.status(500).json({ success: false, message: "Internal server error" });
  }
};

export { requireSignIn, isAdmin, isSubscribed };
