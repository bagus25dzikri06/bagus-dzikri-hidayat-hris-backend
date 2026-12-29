// src/modules/region/region.route.js
const express = require('express');

const JobRepository = require('./job.repository');
const createJobService = require('./job.service');
const createJobController = require('./job.controller');
const schemas = require('./job.validator');

const AuthRepository = require('../../account/auth/auth.repository');
const createAuthenticate = require('../../../shared/middlewares/authenticate');
const authorize = require('../../../shared/middlewares/authorize');
const validate = require('../../../shared/middlewares/validate');

const jobService = createJobService(JobRepository);
const jobController = createJobController(jobService);
const authenticate = createAuthenticate(AuthRepository);

const router = express.Router();

router.get('/', validate({ query: schemas.listJobsQuery }), jobController.getAll);
router.get('/:id', validate({ params: schemas.jobIdParam }), jobController.getById);
router.post('/', authenticate, validate({ body: schemas.createJobSchema }), jobController.create);

router.put('/:id', authenticate, validate({ params: schemas.jobIdParam, body: schemas.updateJobSchema }), jobController.update);
router.delete('/:id', authenticate, validate({ params: schemas.jobIdParam }), jobController.remove);
//router.post('/', authenticate, authorize('dept:add'), validate({ body: schemas.createJobSchema }), jobController.create);

//router.put('/:id', authenticate, authorize('dept:edit'), validate({ params: schemas.jobIdParam, body: schemas.updateJobSchema }), jobController.update);
//router.delete('/:id', authenticate, authorize('dept:delete'), validate({ params: schemas.jobIdParam }), jobController.remove);

module.exports = router;