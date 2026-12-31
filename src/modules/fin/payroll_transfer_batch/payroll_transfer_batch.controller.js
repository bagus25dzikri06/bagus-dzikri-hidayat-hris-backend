// src/modules/region/region.controller.js
const { response } = require('../../../shared/utils/response');
const asyncHandler = require('../../../shared/utils/asyncHandler');

const createPayrollRunController = (payrollRunService) => ({
  getAll: asyncHandler(async (req, res) => {
    const { data, pagination } = await payrollRunService.getPayrollRuns(req.validated.query);
    response.paginate(res, data, pagination);
  }),

  getById: asyncHandler(async (req, res) => {
    const data = await payrollRunService.getPayrollRunById(req.validated.params.id);
    response.success(res, data);
  }),

  create: asyncHandler(async (req, res) => {
    const data = await payrollRunService.createPayrollRun(req.validated.body);
    response.success(res, data, 'Payroll run berhasil dibuat', 201);
  }),

  update: asyncHandler(async (req, res) => {
    const data = await payrollRunService.updatePayrollRun(req.validated.params.id, req.validated.body);
    response.success(res, data, 'Payroll run berhasil diperbarui');
  }),

  remove: asyncHandler(async (req, res) => {
    await payrollRunService.deletePayrollRun(req.validated.params.id);
    response.success(res, null, 'Payroll run berhasil dihapus');
  }),
});

module.exports = createPayrollRunController;