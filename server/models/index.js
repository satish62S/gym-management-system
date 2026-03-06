import { DataTypes } from "sequelize";
import sequelize from "../utils/connectDB.js";

const User = sequelize.define("User", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  name: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, allowNull: false, unique: true },
  password: { type: DataTypes.STRING, allowNull: false },
  city: { type: DataTypes.STRING, allowNull: false },
  contact: { type: DataTypes.STRING, allowNull: false },
  role: { type: DataTypes.INTEGER, defaultValue: 1 }
}, { tableName: "users", timestamps: true });

const Plan = sequelize.define("Plan", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  userName: { type: DataTypes.STRING },
  planName: { type: DataTypes.STRING, allowNull: false, unique: true },
  monthlyPlanAmount: { type: DataTypes.STRING, allowNull: false },
  yearlyPlanAmount: { type: DataTypes.STRING, allowNull: false },
  waterStations: { type: DataTypes.STRING, allowNull: false },
  lockerRooms: { type: DataTypes.STRING, allowNull: false },
  wifiService: { type: DataTypes.STRING, allowNull: false },
  cardioClass: { type: DataTypes.STRING, allowNull: false },
  refreshment: { type: DataTypes.STRING, allowNull: false },
  groupFitnessClasses: { type: DataTypes.STRING, allowNull: false },
  personalTrainer: { type: DataTypes.STRING, allowNull: false },
  specialEvents: { type: DataTypes.STRING, allowNull: false },
  cafeOrLounge: { type: DataTypes.STRING, allowNull: false }
}, { tableName: "membership_plans", timestamps: true });

const Subscription = sequelize.define("Subscription", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  userName: { type: DataTypes.STRING, allowNull: false },
  planType: { type: DataTypes.STRING, allowNull: false },
  planAmount: { type: DataTypes.STRING, allowNull: false }
}, { tableName: "subscriptions", timestamps: true });

const Contact = sequelize.define("Contact", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  name: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, allowNull: false },
  city: { type: DataTypes.STRING, allowNull: false },
  phone: { type: DataTypes.STRING, allowNull: false },
  message: { type: DataTypes.TEXT, allowNull: false }
}, { tableName: "contacts", timestamps: true });

const Feedback = sequelize.define("Feedback", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  message: { type: DataTypes.TEXT, allowNull: false },
  rating: { type: DataTypes.INTEGER, allowNull: false }
}, { tableName: "feedbacks", timestamps: true });

const Member = sequelize.define("Member", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  name: { type: DataTypes.STRING, allowNull: false },
  phone: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, allowNull: false, unique: true },
  membership_plan: { type: DataTypes.STRING, allowNull: false },
  join_date: { type: DataTypes.DATEONLY, allowNull: false },
  expiry_date: { type: DataTypes.DATEONLY, allowNull: false },
  status: { type: DataTypes.STRING, allowNull: false, defaultValue: "active" },
  qr_code: { type: DataTypes.TEXT }
}, { tableName: "members", timestamps: true, indexes: [{ fields: ["email"] }, { fields: ["status"] }] });

const Trainer = sequelize.define("Trainer", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  name: { type: DataTypes.STRING, allowNull: false },
  phone: { type: DataTypes.STRING, allowNull: false },
  specialization: { type: DataTypes.STRING, allowNull: false },
  experience: { type: DataTypes.STRING, allowNull: false },
  salary: { type: DataTypes.DECIMAL(10, 2), allowNull: false }
}, { tableName: "trainers", timestamps: true });

const Attendance = sequelize.define("Attendance", {
  attendance_id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  check_in_time: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
  date: { type: DataTypes.DATEONLY, allowNull: false, defaultValue: DataTypes.NOW }
}, { tableName: "attendance", timestamps: true, indexes: [{ fields: ["date"] }] });

const Payment = sequelize.define("Payment", {
  payment_id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  amount: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
  payment_method: { type: DataTypes.ENUM("Cash", "eSewa", "Khalti"), allowNull: false },
  payment_date: { type: DataTypes.DATEONLY, allowNull: false, defaultValue: DataTypes.NOW },
  status: { type: DataTypes.STRING, allowNull: false, defaultValue: "pending" }
}, { tableName: "payments", timestamps: true, indexes: [{ fields: ["payment_date"] }] });

const Invoice = sequelize.define("Invoice", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  invoice_id: { type: DataTypes.STRING, allowNull: false, unique: true },
  gym_name: { type: DataTypes.STRING, allowNull: false, defaultValue: "Gym Management System" },
  member_name: { type: DataTypes.STRING, allowNull: false },
  membership_plan: { type: DataTypes.STRING, allowNull: false },
  amount_paid: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
  payment_date: { type: DataTypes.DATEONLY, allowNull: false },
  payment_method: { type: DataTypes.STRING, allowNull: false },
  pdf_path: { type: DataTypes.STRING }
}, { tableName: "invoices", timestamps: true });

User.hasMany(Subscription, { foreignKey: "userId", onDelete: "CASCADE" });
Subscription.belongsTo(User, { foreignKey: "userId" });
Plan.hasMany(Subscription, { foreignKey: "planId", onDelete: "CASCADE" });
Subscription.belongsTo(Plan, { foreignKey: "planId" });
User.hasMany(Feedback, { foreignKey: "userId", onDelete: "CASCADE" });
Feedback.belongsTo(User, { foreignKey: "userId" });
Trainer.belongsToMany(Member, { through: "trainer_members", foreignKey: "trainer_id", otherKey: "member_id" });
Member.belongsToMany(Trainer, { through: "trainer_members", foreignKey: "member_id", otherKey: "trainer_id" });
Member.hasMany(Attendance, { foreignKey: "member_id", onDelete: "CASCADE" });
Attendance.belongsTo(Member, { foreignKey: "member_id" });
Member.hasMany(Payment, { foreignKey: "member_id", onDelete: "CASCADE" });
Payment.belongsTo(Member, { foreignKey: "member_id" });
Member.hasMany(Invoice, { foreignKey: "member_id", onDelete: "CASCADE" });
Invoice.belongsTo(Member, { foreignKey: "member_id" });

export { sequelize, User, Plan, Subscription, Contact, Feedback, Member, Trainer, Attendance, Payment, Invoice };
