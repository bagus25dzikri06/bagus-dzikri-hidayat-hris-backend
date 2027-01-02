// src/modules/region/region.route.js
const express = require('express');

const PayrollTransferBatchRepository = require('./payroll_transfer_batch.repository');
const createPayrollTransferBatchService = require('./payroll_transfer_batch.service');
const createPayrollTransferBatchController = require('./payroll_transfer_batch.controller');
const schemas = require('./payroll_transfer_batch.validator');

const AuthRepository = require('../../account/auth/auth.repository');
const createAuthenticate = require('../../../shared/middlewares/authenticate');
const authorize = require('../../../shared/middlewares/authorize');
const validate = require('../../../shared/middlewares/validate');

const payrollTransferBatchService = createPayrollTransferBatchService(PayrollTransferBatchRepository);
const payrollTransferBatchController = createPayrollTransferBatchController(payrollTransferBatchService);
const authenticate = createAuthenticate(AuthRepository);

const router = express.Router();

router.get('/', authenticate, validate({ query: schemas.listPayrollTransferBatchQuery }), payrollTransferBatchController.getAll);
router.get('/:id', authenticate, validate({ params: schemas.payrollTransferBatchIdParam }), payrollTransferBatchController.getById);
router.post('/', authenticate, validate({ body: schemas.createPayrollTransferBatchSchema }), payrollTransferBatchController.create);

router.put('/:id', authenticate, validate({ params: schemas.payrollTransferBatchIdParam, body: schemas.updatePayrollTransferBatchSchema }), payrollTransferBatchController.update);
router.delete('/:id', authenticate, validate({ params: schemas.payrollTransferBatchIdParam }), payrollTransferBatchController.remove);
/*router.get('/', authenticate, authorize('emp:read'), validate({ query: schemas.listBankAccountQuery }), employeeBankAccountController.getAll);
router.get('/:id', authenticate, authorize('emp:read'), validate({ params: schemas.bankAccountIdParam }), employeeBankAccountController.getById);
router.post('/', authenticate, validate({ body: schemas.createBankAccountSchema }), employeeBankAccountController.create);

router.put('/:id', authenticate, validate({ params: schemas.bankAccountIdParam, body: schemas.updateBankAccountSchema }), employeeBankAccountController.update);
router.delete('/:id', authenticate, validate({ params: schemas.bankAccountIdParam }), employeeBankAccountController.remove);*/

module.exports = router;