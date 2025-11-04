const Attendance = require('../models/attendance');
const { Op } = require('sequelize');

// Catat presensi
exports.markAttendance = async (req, res) => {
  try {
    const { userId, date, status, note } = req.body;

    if (!userId || !date || !status) {
      return res.status(400).json({ message: 'userId, date, dan status wajib diisi' });
    }

    const attendance = await Attendance.create({ userId, date, status, note });
    res.status(201).json(attendance);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Lihat riwayat presensi
exports.history = async (req, res) => {
  try {
    const { user_id } = req.params;
    const records = await Attendance.findAll({
      where: { userId: user_id },
      order: [['date', 'DESC']]
    });
    res.json(records);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Rekap kehadiran bulanan
exports.summary = async (req, res) => {
  try {
    const { user_id } = req.params;
    const { year, month } = req.query;

    const start = `${year}-${month}-01`;
    const end = `${year}-${month}-31`;

    const records = await Attendance.findAll({
      where: {
        userId: user_id,
        date: { [Op.between]: [start, end] }
      }
    });

    const total = records.length;
    const present = records.filter(r => r.status === 'present').length;
    const percent = total > 0 ? Math.round((present / total) * 100) : 0;

    res.json({ total, present, percent, records });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
