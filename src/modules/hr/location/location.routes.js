// src/modules/region/region.route.js
const express = require('express');

const LocationRepository = require('./location.repository');
const createLocationService = require('./location.service');
const createLocationController = require('./location.controller');
const schemas = require('./location.validator');

const AuthRepository = require('../../account/auth/auth.repository');
const createAuthenticate = require('../../../shared/middlewares/authenticate');
const authorize = require('../../../shared/middlewares/authorize');
const validate = require('../../../shared/middlewares/validate');

const locationService = createLocationService(LocationRepository);
const locationController = createLocationController(locationService);
const authenticate = createAuthenticate(AuthRepository);

const router = express.Router();

router.get('/city', validate({ query: schemas.listLocationsQuery }), locationController.getAllByCity);
router.get('/address', validate({ query: schemas.listLocationsQuery }), locationController.getAllByAddress);
router.get('/province', validate({ query: schemas.listLocationsQuery }), locationController.getAllByStateProvince);
router.get('/:id', validate({ params: schemas.locationIdParam }), locationController.getById);
router.post('/', authenticate, validate({ body: schemas.createLocationSchema }), locationController.create);

router.put('/:id', authenticate, validate({ params: schemas.locationIdParam, body: schemas.updateLocationSchema }), locationController.update);
router.delete('/:id', authenticate, validate({ params: schemas.locationIdParam }), locationController.remove);

module.exports = router;