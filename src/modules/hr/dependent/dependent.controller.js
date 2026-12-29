// src/modules/region/region.controller.js
const { response } = require('../../../shared/utils/response');
const asyncHandler = require('../../../shared/utils/asyncHandler');

const createDependentController = (employeeService) => ({
  getAll: asyncHandler(async (req, res) => {
    const { data, pagination } = await employeeService.getDependents(req.validated.query);
    response.paginate(res, data, pagination);
  }),

  getById: asyncHandler(async (req, res) => {
    const data = await employeeService.getDependentById(req.validated.params.id);
    response.success(res, data);
  }),

  create: asyncHandler(async (req, res) => {
    const data = await employeeService.createDependent(req.validated.body);
    response.success(res, data, 'Dependent berhasil dibuat', 201);
  }),

  update: asyncHandler(async (req, res) => {
    const data = await employeeService.updateDependent(req.validated.params.id, req.validated.body);
    response.success(res, data, 'Dependent berhasil diperbarui');
  }),

  remove: asyncHandler(async (req, res) => {
    await employeeService.deleteDependent(req.validated.params.id);
    response.success(res, null, 'Dependent berhasil dihapus');
  }),
});

module.exports = createDependentController;