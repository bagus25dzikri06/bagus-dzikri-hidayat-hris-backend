// src/modules/region/region.controller.js
const { response } = require('../../../shared/utils/response');
const asyncHandler = require('../../../shared/utils/asyncHandler');

const createPayrollTransferBatchController = (payrollTransferBatchService) => ({
  getAll: asyncHandler(async (req, res) => {
    const { data, pagination } = await payrollTransferBatchService.getPayrollTransferBatches(req.validated.query);
    response.paginate(res, data, pagination);
  }),

  getById: asyncHandler(async (req, res) => {
    const data = await payrollTransferBatchService.getPayrollTransferBatchById(req.validated.params.id);
    response.success(res, data);
  }),

  create: asyncHandler(async (req, res) => {
    const data = await payrollTransferBatchService.createPayrollTransferBatch(req.validated.body);
    response.success(res, data, 'Payroll transfer batch berhasil dibuat', 201);
  }),

  update: asyncHandler(async (req, res) => {
    const data = await payrollTransferBatchService.updatePayrollTransferBatch(req.validated.params.id, req.validated.body);
    response.success(res, data, 'Payroll transfer batch berhasil diperbarui');
  }),

  remove: asyncHandler(async (req, res) => {
    await payrollTransferBatchService.deletePayrollTransferBatch(req.validated.params.id);
    response.success(res, null, 'Payroll transfer batch berhasil dihapus');
  }),
});

module.exports = createPayrollTransferBatchController;