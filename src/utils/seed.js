const sequelize = require('../config/database');
const User = require('../models/user');
const bcrypt = require('bcryptjs');

async function seedUser() {
  try {
    await sequelize.sync(); // pastikan database siap
    const hashed = await bcrypt.hash('password123', 8);

    
    await User.create({
      name: 'Admin Sekolah',
      email: 'admin@school.local',
      password: hashed, // pakai password yang sudah di-hash
      role: 'admin'
    });

    console.log('✅ User admin berhasil dibuat!');
    process.exit(0);
  } catch (err) {
    console.error('❌ Gagal membuat user:', err.message);
    process.exit(1);
  }
}

seedUser();
