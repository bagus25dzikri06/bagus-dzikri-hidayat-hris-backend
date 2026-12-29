// src/modules/region/region.route.js
const express = require('express');

const DependentRepository = require('./dependent.repository');
const createDependentService = require('./dependent.service');
const createDependentController = require('./dependent.controller');
const schemas = require('./dependent.validator');

const AuthRepository = require('../../account/auth/auth.repository');
const createAuthenticate = require('../../../shared/middlewares/authenticate');
const authorize = require('../../../shared/middlewares/authorize');
const validate = require('../../../shared/middlewares/validate');

const employeeDependentService = createDependentService(DependentRepository);
const employeeDependentController = createDependentController(employeeDependentService);
const authenticate = createAuthenticate(AuthRepository);

const router = express.Router();

router.get('/', authenticate, validate({ query: schemas.listDependentQuery }), employeeDependentController.getAll);
router.get('/:id', authenticate, validate({ params: schemas.dependentIdParam }), employeeDependentController.getById);
router.post('/', authenticate, validate({ body: schemas.createDependentSchema }), employeeDependentController.create);

router.put('/:id', authenticate, validate({ params: schemas.dependentIdParam, body: schemas.updateDependentSchema }), employeeDependentController.update);
router.delete('/:id', authenticate, validate({ params: schemas.dependentIdParam }), employeeDependentController.remove);
/*router.get('/', authenticate, authorize('emp:read'), validate({ query: schemas.listBankAccountQuery }), employeeBankAccountController.getAll);
router.get('/:id', authenticate, authorize('emp:read'), validate({ params: schemas.bankAccountIdParam }), employeeBankAccountController.getById);
router.post('/', authenticate, validate({ body: schemas.createBankAccountSchema }), employeeBankAccountController.create);

router.put('/:id', authenticate, validate({ params: schemas.bankAccountIdParam, body: schemas.updateBankAccountSchema }), employeeBankAccountController.update);
router.delete('/:id', authenticate, validate({ params: schemas.bankAccountIdParam }), employeeBankAccountController.remove);*/

module.exports = router;