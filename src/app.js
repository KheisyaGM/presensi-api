const express = require('express');
const authRoutes = require('./routes/auth');
const sequelize = require('./config/database');
const User = require('./models/user');
const app = express();
const attendanceRoutes = require('./routes/attendance');



app.use(express.json());
app.use('/api/auth', authRoutes)
app.use('/api/attendance', attendanceRoutes);



app.get('/', (req, res) => {
  res.send('✅ Server Presensi API berhasil dijalankan!');
});

const PORT = 3000;

sequelize.sync().then(() => {
  console.log('✅ Database terkoneksi & model tersinkronisasi!');
  app.listen(PORT, () => console.log(`Server berjalan di http://localhost:3000`));
});

