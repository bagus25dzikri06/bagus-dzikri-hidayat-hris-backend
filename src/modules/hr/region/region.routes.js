// src/modules/region/region.route.js
const express = require('express');

const RegionRepository = require('./region.repository');
const createRegionService = require('./region.service');
const createRegionController = require('./region.controller');
const schemas = require('./region.validator');

const AuthRepository = require('../../account/auth/auth.repository');
const createAuthenticate = require('../../../shared/middlewares/authenticate');
const authorize = require('../../../shared/middlewares/authorize');
const validate = require('../../../shared/middlewares/validate');

const regionService = createRegionService(RegionRepository);
const regionController = createRegionController(regionService);
const authenticate = createAuthenticate(AuthRepository);

const router = express.Router();

router.get('/', validate({ query: schemas.listRegionsQuery }), regionController.getAll);
router.get('/:id', validate({ params: schemas.regionIdParam }), regionController.getById);
router.post('/', authenticate, validate({ body: schemas.createRegionSchema }), regionController.create);

router.put('/:id', authenticate, validate({ params: schemas.regionIdParam, body: schemas.updateRegionSchema }),regionController.update);
router.delete('/:id', authenticate, validate({ params: schemas.regionIdParam }), regionController.remove);

module.exports = router;