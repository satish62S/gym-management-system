import fs from "fs";
import path from "path";
import PDFDocument from "pdfkit";
import { Op } from "sequelize";
import { Payment, Member, Invoice, Attendance } from "../models/index.js";

const invoiceDir = path.join(process.cwd(), "server", "invoices");
if (!fs.existsSync(invoiceDir)) fs.mkdirSync(invoiceDir, { recursive: true });

const generateInvoicePdf = async ({ member, payment }) => {
  const invoiceId = `INV-${Date.now()}`;
  const filePath = path.join(invoiceDir, `${invoiceId}.pdf`);
  const doc = new PDFDocument();
  doc.pipe(fs.createWriteStream(filePath));
  doc.fontSize(18).text("Gym Management System Invoice");
  doc.moveDown();
  doc.fontSize(12).text(`Invoice ID: ${invoiceId}`);
  doc.text(`Gym Name: Gym Management System`);
  doc.text(`Member Name: ${member.name}`);
  doc.text(`Membership Plan: ${member.membership_plan}`);
  doc.text(`Amount Paid: ${payment.amount}`);
  doc.text(`Payment Date: ${payment.payment_date}`);
  doc.text(`Payment Method: ${payment.payment_method}`);
  doc.end();
  return { invoiceId, filePath };
};

const createPayment = async (req, res) => {
  try {
    const { member_id, amount, payment_method, payment_date, membership_fee } = req.body;
    const member = await Member.findByPk(member_id);
    if (!member) return res.status(404).json({ success: false, message: "Member not found" });

    const payment = await Payment.create({ member_id, amount, payment_method, payment_date, status: "pending" });
    const paid = await Payment.sum("amount", { where: { member_id } });
    const status = Number(paid) >= Number(membership_fee || 0) ? "paid" : "pending";
    await payment.update({ status });

    const { invoiceId, filePath } = await generateInvoicePdf({ member, payment });
    const invoice = await Invoice.create({
      invoice_id: invoiceId,
      gym_name: "Gym Management System",
      member_id,
      member_name: member.name,
      membership_plan: member.membership_plan,
      amount_paid: payment.amount,
      payment_date: payment.payment_date,
      payment_method: payment.payment_method,
      pdf_path: filePath
    });

    res.status(201).json({ success: true, payment, invoice });
  } catch (error) {
    res.status(500).json({ success: false, message: "Error creating payment", error: error.message });
  }
};

const paymentGatewayReady = async (req, res) => {
  const { gateway, transactionId } = req.body;
  return res.status(200).json({ success: true, gateway, transactionId, verification: "placeholder", statusHandling: "ready" });
};

const financeDashboard = async (req, res) => {
  const totalRevenue = Number((await Payment.sum("amount")) || 0);
  const start = new Date();
  start.setDate(1);
  const monthlyRevenue = Number((await Payment.sum("amount", { where: { payment_date: { [Op.gte]: start.toISOString().slice(0, 10) } } })) || 0);
  const pendingPayments = await Payment.count({ where: { status: "pending" } });
  const activeMembers = await Member.count({ where: { status: "active" } });
  const expiredMemberships = await Member.count({ where: { status: "expired" } });

  res.status(200).json({ success: true, analytics: { totalRevenue, monthlyRevenue, pendingPayments, activeMembers, expiredMemberships } });
};

const dashboardAnalytics = async (req, res) => {
  const totalMembers = await Member.count();
  const activeMembers = await Member.count({ where: { status: "active" } });
  const expiredMembers = await Member.count({ where: { status: "expired" } });
  const month = new Date();
  month.setDate(1);
  const monthlyRevenue = Number((await Payment.sum("amount", { where: { payment_date: { [Op.gte]: month.toISOString().slice(0, 10) } } })) || 0);
  const today = new Date().toISOString().slice(0, 10);
  const attendanceToday = await Attendance.count({ where: { date: today } });
  res.status(200).json({ success: true, dashboard: { totalMembers, activeMembers, expiredMembers, monthlyRevenue, attendanceToday } });
};

export { createPayment, paymentGatewayReady, financeDashboard, dashboardAnalytics };
