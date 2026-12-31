// src/modules/region/region.service.js
const AppError = require('../../../shared/utils/AppError');

// Factory + Dependency Injection
const createAttendanceService = (attendanceRepository) => {
  return {
    async getAttendances(query) {
      const { rows, count } = await attendanceRepository.findAll(query);
      const { page, limit } = query;
      const totalPages = Math.ceil(count / limit);
      return {
        data: rows,
        pagination: { page, limit, total: count, totalPages, hasNext: page < totalPages, hasPrev: page > 1 },
      };
    },

    async createAttendance(data) {
      const attendanceStatus = ['Present', 'Sick', 'Leave', 'Alpha']
      const [attendance, employee] = await Promise.all([
        attendanceRepository.findById(data.attendance_id),
        attendanceRepository.findByEmployeeId(data.employee_id),
      ]);
      if (attendance) throw new AppError('Data attendance sudah tersedia', 409);
      if (employee) throw new AppError('Data employee sudah tersedia', 409);

      if (data.check_out < data.check_in) {
        throw new AppError('Rentang waktu masuk dan keluar kerja tidak valid', 409)
      }

      if (attendanceStatus.includes(data.status) === false) {
        throw new AppError('Status attendance tidak terdaftar', 409)
      }
      
      attendanceRepository.create(data)
    },

    async updateAttendance(attendanceId, data) {
      const [attendance, employee] = await Promise.all([
        attendanceRepository.findById(attendanceId),
        attendanceRepository.findByEmployeeId(data.employee_id),
      ]);
      if (!attendance || !employee) throw new AppError('Attendance dan data employee tidak ditemukan', 409);

      await attendanceRepository.update(attendanceId, data);
      return { message: 'Update attendance berhasil' };
    },

    async deleteAttendance(attendanceId) {
      const used = await attendanceRepository.findById(attendanceId)
      if (!used) throw new AppError('Attendance tidak ditemukan', 409);

      await attendanceRepository.remove(attendanceId);
      return { message: 'Delete attendance berhasil' };
    },

    async getAttendanceById(attendanceId) {
      const attendance = await attendanceRepository.findById(attendanceId);
      if (!attendance) throw new AppError('Attendance tidak ditemukan', 404);
      return attendance;
    },
  };
};

module.exports = createAttendanceService;