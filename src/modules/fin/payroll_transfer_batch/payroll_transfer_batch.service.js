// src/modules/region/region.service.js
const { v4: uuid } = require('uuid');
const AppError = require('../../../shared/utils/AppError');

// Factory + Dependency Injection
const createPayrollTransferBatchService = (payrollTransferBatchRepository) => {
  return {
    async getPayrollTransferBatches(query) {
      const { rows, count } = await payrollTransferBatchRepository.findAll(query);
      const { page, limit } = query;
      const totalPages = Math.ceil(count / limit);
      return {
        data: rows,
        pagination: { page, limit, total: count, totalPages, hasNext: page < totalPages, hasPrev: page > 1 },
      };
    },

    async createPayrollTransferBatch(data) {
      const payrollTransferBatchStatus = ['CREATED', 'SENT', 'PROCESSING', 'PARTIALLY_COMPLETED', 'COMPLETED', 'FAILED'],
      externalRefNo  = await payrollTransferBatchRepository.findByExternalRefNo(data.external_ref_no);
      if (externalRefNo) throw new AppError('External reference number already exists', 409);

      data.bank_batch_id = uuid()

      if (payrollTransferBatchStatus.includes(data.status) === false) {
        throw new AppError('Status payroll transfer batch tidak terdaftar', 409)
      }
      
      payrollTransferBatchRepository.create(data)
    },

    async updatePayrollTransferBatch(transferBatchId, data) {
      const transferBatch = await payrollTransferBatchRepository.findById(transferBatchId)
      if (!transferBatch) throw new AppError('Data transfer batch tidak ditemukan', 409);

      await payrollTransferBatchRepository.update(transferBatch, data);
      return { message: 'Update payroll transfer batch berhasil' };
    },

    async deletePayrollTransferBatch(transferBatchId) {
      const transferBatch = await payrollTransferBatchRepository.findById(transferBatchId)
      if (!transferBatch) throw new AppError('Data transfer batch tidak ditemukan', 409);

      await payrollTransferBatchRepository.remove(transferBatchId);
      return { message: 'Delete payroll transfer batch berhasil' };
    },

    async getPayrollTransferBatchById(transferBatchId) {
      const transferBatch = await payrollTransferBatchRepository.findById(transferBatchId)
      if (!transferBatch) throw new AppError('Data transfer batch tidak ditemukan', 409);
      return transferBatch;
    },
  };
};

module.exports = createPayrollTransferBatchService;