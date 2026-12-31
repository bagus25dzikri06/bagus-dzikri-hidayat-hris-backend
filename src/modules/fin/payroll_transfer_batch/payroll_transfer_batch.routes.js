// src/modules/region/region.route.js
const express = require('express');

const PayrollRunRepository = require('./payroll_transfer_batch.repository');
const createPayrollRunService = require('./payroll_transfer_batch.service');
const createPayrollRunController = require('./payroll_transfer_batch.controller');
const schemas = require('./payroll_transfer_batch.validator');

const AuthRepository = require('../../account/auth/auth.repository');
const createAuthenticate = require('../../../shared/middlewares/authenticate');
const authorize = require('../../../shared/middlewares/authorize');
const validate = require('../../../shared/middlewares/validate');

const payrollRunService = createPayrollRunService(PayrollRunRepository);
const payrollRunController = createPayrollRunController(payrollRunService);
const authenticate = createAuthenticate(AuthRepository);

const router = express.Router();

router.get('/', authenticate, validate({ query: schemas.listPayrollRunQuery }), payrollRunController.getAll);
router.get('/:id', authenticate, validate({ params: schemas.payrollRunIdParam }), payrollRunController.getById);
router.post('/', authenticate, validate({ body: schemas.createPayrollRunSchema }), payrollRunController.create);

router.put('/:id', authenticate, validate({ params: schemas.payrollRunIdParam, body: schemas.updatePayrollRunSchema }), payrollRunController.update);
router.delete('/:id', authenticate, validate({ params: schemas.payrollRunIdParam }), payrollRunController.remove);
/*router.get('/', authenticate, authorize('emp:read'), validate({ query: schemas.listBankAccountQuery }), employeeBankAccountController.getAll);
router.get('/:id', authenticate, authorize('emp:read'), validate({ params: schemas.bankAccountIdParam }), employeeBankAccountController.getById);
router.post('/', authenticate, validate({ body: schemas.createBankAccountSchema }), employeeBankAccountController.create);

router.put('/:id', authenticate, validate({ params: schemas.bankAccountIdParam, body: schemas.updateBankAccountSchema }), employeeBankAccountController.update);
router.delete('/:id', authenticate, validate({ params: schemas.bankAccountIdParam }), employeeBankAccountController.remove);*/

module.exports = router;