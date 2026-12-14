const User = require('../models/User');
const config = require('../config/env');
const logger = require('./logger');

const ensureDefaultUsers = async () => {
  try {
    const usersToEnsure = [
      {
        name: 'Demo Admin',
        email: 'admin@pizza.com',
        password: 'password123',
        role: 'admin',
        isVerified: true,
      },
      {
        name: 'Demo Customer',
        email: 'customer@pizza.com',
        password: 'password123',
        role: 'user',
        isVerified: true,
      },
    ];

    if (config.admin?.email && config.admin?.defaultPassword) {
      usersToEnsure.push({
        name: 'System Admin',
        email: config.admin.email.trim().toLowerCase(),
        password: config.admin.defaultPassword,
        role: 'admin',
        isVerified: true,
      });
    }

    for (const userData of usersToEnsure) {
      const email = userData.email.trim().toLowerCase();
      const existing = await User.findOne({ email });
      if (!existing) {
        await User.create({
          ...userData,
          email,
        });
        logger.info(`✅ Default ${userData.role} user created: ${email}`);
      }
    }
  } catch (error) {
    logger.error(`Failed to ensure default users: ${error.message}`);
  }
};

module.exports = ensureDefaultUsers;
