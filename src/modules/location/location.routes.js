// src/modules/region/region.route.js
const express = require('express');

const CountryRepository = require('./location.repository');
const createCountryService = require('./location.service');
const createCountryController = require('./country.controller');
const schemas = require('./location.validator');

const AuthRepository = require('../auth/auth.repository');
const createAuthenticate = require('../../shared/middlewares/authenticate');
const authorize = require('../../shared/middlewares/authorize');
const validate = require('../../shared/middlewares/validate');

const countryService = createCountryService(CountryRepository);
const countryController = createCountryController(countryService);
const authenticate = createAuthenticate(AuthRepository);

const router = express.Router();

router.get('/', validate({ query: schemas.listCountriesQuery }), countryController.getAll);
router.get('/:id', validate({ params: schemas.countryIdParam }), countryController.getById);
router.post('/', authenticate, validate({ body: schemas.createCountrySchema }), countryController.create);

router.put('/:id', authenticate, validate({ params: schemas.countryIdParam, body: schemas.updateCountrySchema }),countryController.update);
router.delete('/:id', authenticate, validate({ params: schemas.countryIdParam }), countryController.remove);

module.exports = router;