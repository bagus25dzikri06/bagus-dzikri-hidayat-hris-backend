// src/modules/region/region.service.js
const AppError = require('../../shared/utils/AppError');

// Factory + Dependency Injection
const createEmployeeService = (employeeRepository) => {
  return {
    async getEmployees(query) {
      const { rows, count } = await employeeRepository.findAll(query);
      const { page, limit } = query;
      const totalPages = Math.ceil(count / limit);
      return {
        data: rows,
        pagination: { page, limit, total: count, totalPages, hasNext: page < totalPages, hasPrev: page > 1 },
      };
    },

    async createEmployee(data) {
      const employee = await employeeRepository.findById(data.employee_id);
      if (employee) throw new AppError('Data employee/manager sudah tersedia', 409);
      
      employeeRepository.create(data)
    },

    async updateEmployee(employeeId, data) {
      const employee = await employeeRepository.findById(employeeId);
      if (!employee) throw new AppError('Employee tidak ditemukan', 409);

      await employeeRepository.update(employeeId, data);
      return { message: 'Update employee berhasil' };
    },

    async deleteEmployee(employeeId) {
      const used = await employeeRepository.countEmployees(employeeId);
      if (used) throw new AppError(`Employee ini masih menjadi manager bagi ${used} employee lain`, 409);

      await employeeRepository.remove(employeeId);
      return { message: 'Delete employee berhasil' };
    },

    async getEmployeeById(employeeId) {
      const employee = await employeeRepository.findById(employeeId);
      if (!employee) throw new AppError('Employee tidak ditemukan', 404);
      return employee;
    },
  };
};

module.exports = createEmployeeService;