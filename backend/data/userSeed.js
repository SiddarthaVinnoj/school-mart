const User = require('../models/User');
const bcrypt = require('bcryptjs');

const users = [
  {
    name: 'Admin User',
    email: 'admin@schoolmart.com',
    password: 'admin123',
    phone: '+1234567890',
    role: 'admin',
  },
  {
    name: 'Manager User',
    email: 'manager@schoolmart.com',
    password: 'manager123',
    phone: '+0987654321',
    role: 'admin',
  },
];

const seedUsers = async () => {
  try {
    // Always delete and reseed to ensure correct passwords
    await User.deleteMany({ role: 'admin' });
    
    // Hash passwords
    const hashedUsers = await Promise.all(
      users.map(async (user) => {
        const hashedPassword = await bcrypt.hash(user.password, 10);
        return { ...user, password: hashedPassword };
      })
    );

    await User.insertMany(hashedUsers);
    console.log('Admin users seeded successfully:', hashedUsers.map(u => ({ name: u.name, email: u.email })));
  } catch (error) {
    console.error('User seed error:', error);
  }
};

module.exports = { seedUsers };
