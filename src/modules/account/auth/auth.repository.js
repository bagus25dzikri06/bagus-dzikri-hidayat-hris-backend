// src/modules/auth/auth.repository.js
const { Op } = require('sequelize');
const {
  User, Role, Permission, UserRole, UserToken, OtpCode, AuditLog,
} = require('../../../database/models');

// gunakan soft delete (deleted_at IS NULL)untuk user agar data tetep di keep di db
// raw: true -> hasil berupa objek biasa (camelCase), bukan instance Sequelize.
const USER_ATTRS = [
  'user_id', 'username', 'email', 'password_hash', 'full_name',
  'is_active', 'is_email_verified', 'failed_attempts', 'locked_until',
];

const AuthRepository = {
  // ---------- USER ----------
  findByUserId: (userId) => User.findOne({ where: { user_id: userId }, attributes: USER_ATTRS, raw: true }),

  findByEmail: (email) => User.findOne({ where: { email }, attributes: USER_ATTRS, raw: true }),

  findByUsername: (username) => User.findOne({ where: { username }, attributes: USER_ATTRS, raw: true }),

  findUserById: (userId) =>
    User.findOne({
      where: { user_id: userId },
      attributes: ['user_id', 'username', 'email', 'full_name', 'phone_number', 'profile_picture_url', 'password_hash', 'is_active', 'createdAt'],
      raw: true,
    }),

  // User + default role berlaku atomik, artinya jika saat insert gagal salah satu, maka data yg udah masuk ke db rollback semua
  createUserWithDefaultRole({ username, email, passwordHash, fullName }) {
    return sequelize.transaction(async (transaction) => {
      const user = await User.create({ username, email, password_hash: passwordHash, full_name: fullName }, { transaction });
      const role = await Role.findOne({ where: { role_code: 'USER', is_active: true }, transaction });
      if (role) await UserRole.create({ user_id: user.user_id, role_id: role.role_id }, { transaction });
      return user.user_id;
    });
  },

  async activateUser(userId) {
    await User.update(
      { is_active: true, is_email_verified: true, email_verified_at: new Date() },
      { where: { user_id: userId } }
    );
  },

  async incrementFailedAttempts(userId, lockoutAt = null) {
    const data = { failed_attempts: sequelize.literal('failed_attempts + 1') };
    if (lockoutAt) data.locked_until = lockoutAt;
    await User.update(data, { where: { user_id: userId } });
  },

  async resetFailedAttempts(userId, ipAddress) {
    await User.update(
      { failed_attempts: 0, locked_until: null, last_login_at: new Date(), last_login_ip: ipAddress || null },
      { where: { user_id: userId } }
    );
  },

  async resetPassword(userId, passwordHash) {
    await User.update(
      { password_hash: passwordHash },
      { where: { user_id: userId } }
    )
  },

  // ---------- ROLES & PERMISSIONS ----------
  async getUserRolesAndPermissions(userId) {
    const user = await User.findOne({
      where: { user_id: userId },
      attributes: ['user_id'],
      include: [{
        model: Role,
        as: 'roles',
        attributes: ['role_id', 'role_code', 'role_name'],
        where: { is_active: true },
        required: false,
        through: {
          attributes: [],
          where: { [Op.or]: [{ expires_at: null }, { expires_at: { [Op.gt]: new Date() } }] },
        },
        include: [{
          model: Permission,
          as: 'permissions',
          attributes: ['permission_code', 'module', 'action'],
          required: false,
          through: { attributes: [] },
        }],
      }],
    });
    if (!user) return { roles: [], permissions: [] };

    const plainRoles = user.get({ plain: true }).roles || [];

    const permMap = new Map();
    for (const role of plainRoles)
      for (const perm of role.permissions || []) permMap.set(perm.permission_code, perm);

    return {
      roles: plainRoles,
      permissions: [...permMap.values()],
    };
  },

  // ---------- TOKENS ----------
  async saveToken({ userId, tokenType, tokenValue, expiresAt, deviceInfo, ipAddress }) {
    await UserToken.create({
      user_id: userId, 
      token_type: tokenType, 
      token_value: tokenValue, 
      expires_at: expiresAt,
      device_info: deviceInfo || null, ip_address: ipAddress || null,
    });
  },

  findRefreshToken: (tokenValue) =>
    UserToken.findOne({
      where: { token_value: tokenValue, tokenType: 'REFRESH', is_revoked: false, expires_at: { [Op.gt]: new Date() } },
      attributes: ['token_id', 'user_id', 'expires_at'],
      raw: true,
    }),

  async revokeToken(tokenValue, revokedBy = 'LOGOUT') {
    await UserToken.update(
      { is_revoked: true, revoked_at: new Date(), revoked_by: revokedBy },
      { where: { token_value: tokenValue, is_revoked: false } }
    );
  },

  async revokeAllUserTokens(userId, revokedBy = 'LOGOUT') {
    await UserToken.update(
      { is_revoked: true, revoked_at: new Date(), revoked_by: revokedBy },
      { where: { user_id: userId, is_revoked: false  } }
    );
  },

  async isJtiRevoked(jti) {
    const t = await UserToken.findOne({
      where: { token_value: jti, token_type: 'ACCESS_JTI', is_revoked: true },
      attributes: ['token_id'],
      raw: true,
    });
    return !!t;
  },

  // ---------- OTP ----------
  createOtp({ userId, otpHash, purpose, expiresAt }) {
    return sequelize.transaction(async (transaction) => {
      // OTP lama untuk purpose yang sama dinonaktifkan
      await OtpCode.update({ is_used: true }, { where: { user_id: userId, purpose, is_used: false }, transaction });
      await OtpCode.create({ user_id: userId, otp_hash: otpHash, purpose, expires_at: expiresAt }, { transaction });
    });
  },

  findActiveOtp: (userId, purpose) =>
    OtpCode.findOne({
      where: {
        user_id: userId, purpose, is_used: false,
        expires_at: { [Op.gt]: new Date() },
        attempts: { [Op.lt]: sequelize.col('max_attempts') }, // bandingkan dua kolom
      },
      order: [['createdAt', 'DESC']],
      raw: true,
    }),

  async incrementOtpAttempts(otpId) {
    await OtpCode.update({ attempts: sequelize.literal('attempts + 1') }, { where: { otp_id: otpId } });
  },

  async markOtpUsed(otpId) {
    await OtpCode.update({ is_used: true, used_at: new Date() }, { where: { otp_id: otpId } });
  },

  // ---------- AUDIT ----------
  async createAuditLog({ userId, action, status, ipAddress, userAgent, detail }) {
    await AuditLog.create({
      user_id: userId || null, action, status,
      ip_address: ipAddress || null, user_agent: userAgent || null, detail: detail || null,
    });
  },

  // ---------- LIST ----------
  async findAllUsers({ page = 1, limit = 10, search } = {}) {
    const where = {};
    if (search) {
      where[Op.or] = [
        { username: { [Op.iLike]: `%${search}%` } },
        { email: { [Op.iLike]: `%${search}%` } },
        { full_name: { [Op.iLike]: `%${search}%` } },
      ];
    }

    const { rows, count } = await User.findAndCountAll({
      where,
      limit,
      offset: (page - 1) * limit,
      attributes: ['user_id', 'username', 'email', 'full_name', 'phone_number', 'profile_picture_url', 'is_active', 'is_email_verified', 'createdAt'],
      include: [{
        model: Role,
        as: 'roles',
        attributes: ['role_id', 'role_code', 'role_name'],
        through: { attributes: [] },
        where: { isActive: true },
        required: false,
      }],
      order: [['createdAt', 'DESC']],
      distinct: true, // wajib saat ada include agar count benar
    });

    const totalPages = Math.ceil(count / limit);
    return {
      data: rows.map((r) => r.get({ plain: true })),
      pagination: { page, limit, total: count, totalPages, hasNext: page < totalPages, hasPrev: page > 1 },
    };
  },
};

module.exports = AuthRepository;