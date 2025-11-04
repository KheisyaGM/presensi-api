const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const User = require('./user');

const Attendance = sequelize.define('Attendance', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  date: {
    type: DataTypes.DATEONLY,
    allowNull: false
  },
  status: {
    type: DataTypes.STRING,
    allowNull: false // misal: 'present', 'absent', 'late'
  },
  note: {
    type: DataTypes.STRING,
    allowNull: true
  }
});

Attendance.belongsTo(User, { foreignKey: 'userId' });
User.hasMany(Attendance, { foreignKey: 'userId' });

module.exports = Attendance;
