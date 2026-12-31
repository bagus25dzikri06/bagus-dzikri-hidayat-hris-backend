// src/modules/region/region.route.js
const express = require('express');

const SagaInstanceRepository = require('./saga_instance.repository');
const createSagaInstanceService = require('./saga_instance.service');
const createSagaInstanceController = require('./saga_instance.controller');
const schemas = require('./saga_instance.validator');

const AuthRepository = require('../../account/auth/auth.repository');
const createAuthenticate = require('../../../shared/middlewares/authenticate');
const authorize = require('../../../shared/middlewares/authorize');
const validate = require('../../../shared/middlewares/validate');

const sagaInstanceService = createSagaInstanceService(SagaInstanceRepository);
const sagaInstanceController = createSagaInstanceController(sagaInstanceService);
const authenticate = createAuthenticate(AuthRepository);

const router = express.Router();

router.get('/', authenticate, validate({ query: schemas.listSagaInstanceQuery }), sagaInstanceController.getAll);
router.get('/:id', authenticate, validate({ params: schemas.sagaInstanceIdParam }), sagaInstanceController.getById);
router.post('/', authenticate, validate({ body: schemas.createSagaInstanceSchema }), sagaInstanceController.create);

router.put('/:id', authenticate, validate({ params: schemas.sagaInstanceIdParam, body: schemas.updateSagaInstanceSchema }), sagaInstanceController.update);
router.delete('/:id', authenticate, validate({ params: schemas.sagaInstanceIdParam }), sagaInstanceController.remove);
/*router.get('/', authenticate, authorize('emp:read'), validate({ query: schemas.listBankAccountQuery }), employeeBankAccountController.getAll);
router.get('/:id', authenticate, authorize('emp:read'), validate({ params: schemas.bankAccountIdParam }), employeeBankAccountController.getById);
router.post('/', authenticate, validate({ body: schemas.createBankAccountSchema }), employeeBankAccountController.create);

router.put('/:id', authenticate, validate({ params: schemas.bankAccountIdParam, body: schemas.updateBankAccountSchema }), employeeBankAccountController.update);
router.delete('/:id', authenticate, validate({ params: schemas.bankAccountIdParam }), employeeBankAccountController.remove);*/

module.exports = router;