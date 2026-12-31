// src/modules/region/region.service.js
const AppError = require('../../../shared/utils/AppError');

// Factory + Dependency Injection
const createSagaInstanceService = (sagaRepository) => {
  return {
    async getSagaInstances(query) {
      const { rows, count } = await sagaRepository.findAll(query);
      const { page, limit } = query;
      const totalPages = Math.ceil(count / limit);
      return {
        data: rows,
        pagination: { page, limit, total: count, totalPages, hasNext: page < totalPages, hasPrev: page > 1 },
      };
    },

    async createSagaInstance(data) {
      const sagaStatus = ['IN_PROGRESS', 'COMPLETED', 'FAILED', 'CANCELLED']
      const saga = await sagaRepository.findById(data.saga_id);
      if (saga) throw new AppError('Data saga sudah tersedia', 409);

      if (sagaStatus.includes(data.status) === false) {
        throw new AppError('Status overtime tidak terdaftar', 409)
      }
      
      sagaRepository.create(data)
    },

    async updateSagaInstance(sagaId, data) {
      const saga = await sagaRepository.findById(data.saga_id);
      if (saga) throw new AppError('Data saga sudah tersedia', 409);

      await sagaRepository.update(sagaId, data);
      return { message: 'Update saga berhasil' };
    },

    async deleteSagaInstance(sagaId) {
      const used = await sagaRepository.findById(sagaId)
      if (!used) throw new AppError('Saga instance tidak ditemukan', 409);

      await sagaRepository.remove(sagaId);
      return { message: 'Delete saga instance berhasil' };
    },

    async getSagaInstanceById(sagaId) {
      const saga = await sagaRepository.findById(sagaId);
      if (!saga) throw new AppError('Saga instance tidak ditemukan', 404);
      return saga;
    },
  };
};

module.exports = createSagaInstanceService;