// src/modules/region/region.service.js
const AppError = require('../../../shared/utils/AppError');

// Factory + Dependency Injection
const createOvertimeService = (overtimeRepository) => {
  return {
    async getOvertimes(query) {
      const { rows, count } = await overtimeRepository.findAll(query);
      const { page, limit } = query;
      const totalPages = Math.ceil(count / limit);
      return {
        data: rows,
        pagination: { page, limit, total: count, totalPages, hasNext: page < totalPages, hasPrev: page > 1 },
      };
    },

    async createOvertime(data) {
      const [overtime, employee] = await Promise.all([
        overtimeRepository.findById(data.attendance_id),
        overtimeRepository.findByEmployeeId(data.employee_id),
      ]);
      if (overtime) throw new AppError('Data overtime sudah tersedia', 409);
      if (employee) throw new AppError('Data employee sudah tersedia', 409);
      
      overtimeRepository.create(data)
    },

    async updateOvertime(overtimeId, data) {
      const [attendance, employee] = await Promise.all([
        overtimeRepository.findById(data.attendance_id),
        overtimeRepository.findByEmployeeId(data.employee_id),
      ]);
      if (attendance) throw new AppError('Data attendance sudah tersedia', 409);
      if (employee) throw new AppError('Data employee sudah tersedia', 409);

      await overtimeRepository.update(overtimeId, data);
      return { message: 'Update overtime berhasil' };
    },

    async deleteOvertime(overtimeId) {
      const used = await overtimeRepository.findById(overtimeId)
      if (!used) throw new AppError('Overtime tidak ditemukan', 409);

      await overtimeRepository.remove(overtimeId);
      return { message: 'Delete overtime berhasil' };
    },

    async getOvertimeById(overtimeId) {
      const overtime = await overtimeRepository.findById(overtimeId);
      if (!overtime) throw new AppError('Overtime tidak ditemukan', 404);
      return overtime;
    },
  };
};

module.exports = createOvertimeService;