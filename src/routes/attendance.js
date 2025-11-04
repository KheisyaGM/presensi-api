const express = require('express');
const router = express.Router();
const attendanceController = require('../controllers/attendanceController');

router.post('/', attendanceController.markAttendance);
router.get('/history/:user_id', attendanceController.history);
router.get('/summary/:user_id', attendanceController.summary);

module.exports = router;
