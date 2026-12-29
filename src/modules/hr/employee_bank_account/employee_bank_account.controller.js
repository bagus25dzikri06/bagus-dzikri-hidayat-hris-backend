// src/modules/region/region.controller.js
const { response } = require('../../../shared/utils/response');
const asyncHandler = require('../../../shared/utils/asyncHandler');

const createEmployeeBankAccountController = (employeeService) => ({
  getAll: asyncHandler(async (req, res) => {
    const { data, pagination } = await employeeService.getEmployeeBankAccounts(req.validated.query);
    response.paginate(res, data, pagination);
  }),

  getAllByBank: asyncHandler(async (req, res) => {
    const { data, pagination } = await employeeService.getEmployeeBankAccountsByBank(req.validated.query);
    response.paginate(res, data, pagination);
  }),

  getById: asyncHandler(async (req, res) => {
    const data = await employeeService.getEmployeeBankAccountById(req.validated.params.id);
    response.success(res, data);
  }),

  create: asyncHandler(async (req, res) => {
    const data = await employeeService.createEmployeeBankAccount(req.validated.body);
    response.success(res, data, 'Employee Bank Account berhasil dibuat', 201);
  }),

  update: asyncHandler(async (req, res) => {
    const data = await employeeService.updateEmployeeBankAccount(req.validated.params.id, req.validated.body);
    response.success(res, data, 'Employee Bank Account berhasil diperbarui');
  }),

  remove: asyncHandler(async (req, res) => {
    await employeeService.deleteEmployeeBankAccount(req.validated.params.id);
    response.success(res, null, 'Employee Bank Account berhasil dihapus');
  }),
});

module.exports = createEmployeeBankAccountController;