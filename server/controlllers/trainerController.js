import { Trainer, Member } from "../models/index.js";

const createTrainer = async (req, res) => {
  try {
    const trainer = await Trainer.create(req.body);
    res.status(201).json({ success: true, trainer });
  } catch (error) {
    res.status(500).json({ success: false, message: "Error creating trainer", error: error.message });
  }
};

const getTrainers = async (req, res) => {
  const trainers = await Trainer.findAll({ include: [Member] });
  res.status(200).json({ success: true, trainers });
};

const updateTrainer = async (req, res) => {
  const trainer = await Trainer.findByPk(req.params.id);
  if (!trainer) return res.status(404).json({ success: false, message: "Trainer not found" });
  await trainer.update(req.body);
  res.status(200).json({ success: true, trainer });
};

const deleteTrainer = async (req, res) => {
  const deleted = await Trainer.destroy({ where: { id: req.params.id } });
  if (!deleted) return res.status(404).json({ success: false, message: "Trainer not found" });
  res.status(200).json({ success: true, message: "Trainer deleted" });
};

const assignTrainerToMember = async (req, res) => {
  const { trainerId, memberId } = req.body;
  const trainer = await Trainer.findByPk(trainerId);
  const member = await Member.findByPk(memberId);
  if (!trainer || !member) return res.status(404).json({ success: false, message: "Trainer or member not found" });
  await trainer.addMember(member);
  res.status(200).json({ success: true, message: "Trainer assigned to member" });
};

export { createTrainer, getTrainers, updateTrainer, deleteTrainer, assignTrainerToMember };
