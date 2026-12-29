// src/modules/region/region.service.js
const AppError = require('../../../shared/utils/AppError');

// Factory + Dependency Injection
const createDepartmentService = (departmentRepository) => {
  return {
    async getDepartments(query) {
      const { rows, count } = await departmentRepository.findAll(query);
      const { page, limit } = query;
      const totalPages = Math.ceil(count / limit);
      return {
        data: rows,
        pagination: { page, limit, total: count, totalPages, hasNext: page < totalPages, hasPrev: page > 1 },
      };
    },

    async createDepartment(data) {
      const [department, location] = await Promise.all([
        departmentRepository.findById(data.department_id),
        departmentRepository.findLocationById(data.location_id)
      ])

      if (department) throw new AppError('Department sudah tersedia', 409);
      if (!location) throw new AppError('Location tidak ditemukan', 409);
      
      departmentRepository.create(data)
    },

    async updateDepartment(departmentId, data) {
      const department = await departmentRepository.findById(departmentId);
      if (!department) throw new AppError('Department tidak ditemukan', 409);

      await departmentRepository.update(departmentId, data);
      return { message: 'Update department berhasil' };
    },

    async deleteDepartment(departmentId) {
      const used = await departmentRepository.countLocations(departmentId);
      if (used) throw new AppError(`Department ini masih memiliki cabang di ${used} location`, 409);

      await departmentRepository.remove(departmentId);
      return { message: 'Delete department berhasil' };
    },

    async getDepartmentById(departmentId) {
      const department = await departmentRepository.findById(departmentId);
      if (!department) throw new AppError('Department tidak ditemukan', 404);
      return department;
    },
  };
};

module.exports = createDepartmentService;