import QRCode from "qrcode";
import { Op } from "sequelize";
import { Member, Trainer, Payment, Attendance } from "../models/index.js";

const updateMembershipStatusForAll = async () => {
  const today = new Date().toISOString().slice(0, 10);
  await Member.update({ status: "expired" }, { where: { expiry_date: { [Op.lt]: today } } });
};

const createMember = async (req, res) => {
  try {
    const member = await Member.create(req.body);
    const qr_code = await QRCode.toDataURL(`member:${member.id}`);
    await member.update({ qr_code });
    return res.status(201).json({ success: true, member });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Error creating member", error: error.message });
  }
};

const getMembers = async (req, res) => {
  try {
    const search = req.query.search || "";
    const where = search ? { name: { [Op.like]: `%${search}%` } } : {};
    const members = await Member.findAll({ include: [Trainer], where });
    return res.status(200).json({ success: true, members });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Error fetching members", error: error.message });
  }
};

const getMemberById = async (req, res) => {
  try {
    const member = await Member.findByPk(req.params.id, { include: [Trainer, Payment, Attendance] });
    if (!member) return res.status(404).json({ success: false, message: "Member not found" });
    return res.status(200).json({ success: true, member });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Error fetching member", error: error.message });
  }
};

const updateMember = async (req, res) => {
  try {
    const member = await Member.findByPk(req.params.id);
    if (!member) return res.status(404).json({ success: false, message: "Member not found" });
    await member.update(req.body);
    return res.status(200).json({ success: true, member });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Error updating member", error: error.message });
  }
};

const deleteMember = async (req, res) => {
  try {
    const deleted = await Member.destroy({ where: { id: req.params.id } });
    if (!deleted) return res.status(404).json({ success: false, message: "Member not found" });
    return res.status(200).json({ success: true, message: "Member deleted" });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Error deleting member", error: error.message });
  }
};

const membershipWarnings = async (req, res) => {
  try {
    const today = new Date();
    const members = await Member.findAll();
    const warnings = members.filter((m) => new Date(m.expiry_date) <= today).map((m) => ({ id: m.id, name: m.name, status: "expired" }));
    return res.status(200).json({ success: true, warnings });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Error in membership warning", error: error.message });
  }
};

export { createMember, getMembers, getMemberById, updateMember, deleteMember, membershipWarnings, updateMembershipStatusForAll };
