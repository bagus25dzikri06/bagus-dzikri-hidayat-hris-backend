// src/shared/utils/authHelper.js
const crypto = require('crypto');
const config = require('../../config');

const addMs = (ms) => new Date(Date.now() + ms);

const authHelper = {
  // OTP 6 digit, CSPRNG (bukan Math.random)
  generateOtp: () => String(crypto.randomInt(0, 1_000_000)).padStart(6, '0'),

  otpExpiresAt: () => addMs(config.otp.expiresMinutes * 60 * 1000),
  refreshExpiresAt: () => addMs(config.jwt.refreshDays * 24 * 60 * 60 * 1000),

  buildJwtPayload(user, roles = [], permissions = []) {
    return {
      sub: user.userId,
      username: user.username,
      email: user.email,
      roles: roles.map((r) => r.roleCode),
      permissions: permissions.map((p) => p.permissionCode),
    };
  },

  buildAuthResponse(user, roles, permissions, accessToken, refreshToken) {
    return {
      accessToken,
      refreshToken,
      tokenType: 'Bearer',
      expiresIn: config.jwt.accessExpiresIn,
      user: {
        userId: user.user_id,
        username: user.username,
        email: user.email,
        fullName: user.full_name,
      },
      roles: roles.map((r) => ({ roleId: r.role_id, roleCode: r.role_code, roleName: r.role_name })),
      permissions: permissions.map((p) => p.permission_code),
    };
  },
};

module.exports = authHelper;