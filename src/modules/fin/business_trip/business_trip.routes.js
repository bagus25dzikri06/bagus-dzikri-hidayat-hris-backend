// src/modules/region/region.route.js
const express = require('express');

const BusinessTripRepository = require('./business_trip.repository');
const createBusinessTripService = require('./business_trip.service');
const createBusinessTripController = require('./business_trip.controller');
const schemas = require('./business_trip.validator');

const AuthRepository = require('../../account/auth/auth.repository');
const createAuthenticate = require('../../../shared/middlewares/authenticate');
const authorize = require('../../../shared/middlewares/authorize');
const validate = require('../../../shared/middlewares/validate');

const businessTripService = createBusinessTripService(BusinessTripRepository);
const businessTripController = createBusinessTripController(businessTripService);
const authenticate = createAuthenticate(AuthRepository);

const router = express.Router();

router.get('/', authenticate, validate({ query: schemas.listBusinessTripQuery }), businessTripController.getAll);
router.get('/:id', authenticate, validate({ params: schemas.businessTripIdParam }), businessTripController.getById);
router.post('/', authenticate, validate({ body: schemas.createBusinessTripSchema }), businessTripController.create);

router.put('/:id', authenticate, validate({ params: schemas.businessTripIdParam, body: schemas.updateBusinessTripSchema }), businessTripController.update);
router.delete('/:id', authenticate, validate({ params: schemas.businessTripIdParam }), businessTripController.remove);
/*router.get('/', authenticate, authorize('emp:read'), validate({ query: schemas.listBankAccountQuery }), employeeBankAccountController.getAll);
router.get('/:id', authenticate, authorize('emp:read'), validate({ params: schemas.bankAccountIdParam }), employeeBankAccountController.getById);
router.post('/', authenticate, validate({ body: schemas.createBankAccountSchema }), employeeBankAccountController.create);

router.put('/:id', authenticate, validate({ params: schemas.bankAccountIdParam, body: schemas.updateBankAccountSchema }), employeeBankAccountController.update);
router.delete('/:id', authenticate, validate({ params: schemas.bankAccountIdParam }), employeeBankAccountController.remove);*/

module.exports = router;