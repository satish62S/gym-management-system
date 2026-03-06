import { Attendance, Member } from "../models/index.js";

const checkInByQr = async (req, res) => {
  try {
    const { qrData } = req.body;
    const memberId = Number((qrData || "").split(":")[1]);
    const member = await Member.findByPk(memberId);
    if (!member) return res.status(404).json({ success: false, message: "Member not found" });

    const now = new Date();
    const date = now.toISOString().slice(0, 10);
    const attendance = await Attendance.create({ member_id: member.id, check_in_time: now, date });
    res.status(201).json({ success: true, attendance });
  } catch (error) {
    res.status(500).json({ success: false, message: "QR check-in failed", error: error.message });
  }
};

const attendanceToday = async (req, res) => {
  const date = new Date().toISOString().slice(0, 10);
  const total = await Attendance.count({ where: { date } });
  res.status(200).json({ success: true, total });
};

export { checkInByQr, attendanceToday };
