// src/modules/region/region.service.js
const AppError = require('../../../shared/utils/AppError');

// Factory + Dependency Injection
const createDependentService = (dependentRepository) => {
  return {
    async getDependents(query) {
      const { rows, count } = await dependentRepository.findAll(query);
      const { page, limit } = query;
      const totalPages = Math.ceil(count / limit);
      return {
        data: rows,
        pagination: { page, limit, total: count, totalPages, hasNext: page < totalPages, hasPrev: page > 1 },
      };
    },

    async createDependent(data) {
      const dependent = await dependentRepository.findById(data.dependent_id);
      if (dependent) throw new AppError('Data dependent sudah tersedia', 409);
      
      dependentRepository.create(data)
    },

    async updateDependent(dependentId, data) {
      const dependent = await dependentRepository.findById(dependentId);
      if (!dependent) throw new AppError('Dependent tidak ditemukan', 409);

      await dependentRepository.update(dependentId, data);
      return { message: 'Update dependent berhasil' };
    },

    async deleteDependent(dependentId) {
      const [used, dependent] = await Promise.all([
        dependentRepository.findById(dependentId),
        dependentRepository.countEmployees(dependentId)
      ])

      if (!dependent) throw new AppError('Dependent tidak ditemukan', 409);
      if (used) throw new AppError(`Dependent ini masih memiliki relationship dengan ${used} employee dan employee masih memiliki ${relationship} dependent`, 409);

      await dependentRepository.remove(dependentId);
      return { message: 'Delete dependent berhasil' };
    },

    async getDependentById(dependentId) {
      const dependent = await dependentRepository.findById(dependentId);
      if (!dependent) throw new AppError('Dependent tidak ditemukan', 404);
      return dependent;
    },
  };
};

module.exports = createDependentService;