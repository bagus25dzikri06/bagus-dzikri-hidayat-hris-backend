// src/modules/region/region.route.js
const express = require('express');

const DepartmentRepository = require('./department.repository');
const createDepartmentService = require('./department.service');
const createDepartmentController = require('./department.controller');
const schemas = require('./department.validator');

const AuthRepository = require('../../account/auth/auth.repository');
const createAuthenticate = require('../../../shared/middlewares/authenticate');
const authorize = require('../../../shared/middlewares/authorize');
const validate = require('../../../shared/middlewares/validate');

const departmentService = createDepartmentService(DepartmentRepository);
const departmentController = createDepartmentController(departmentService);
const authenticate = createAuthenticate(AuthRepository);

const router = express.Router();

router.get('/', validate({ query: schemas.listDepartmentsQuery }), departmentController.getAll);
router.get('/:id', validate({ params: schemas.departmentIdParam }), departmentController.getById);
router.post('/', authenticate, validate({ body: schemas.createDepartmentSchema }), departmentController.create);

router.put('/:id', authenticate, validate({ params: schemas.departmentIdParam, body: schemas.updateDepartmentSchema }), departmentController.update);
router.delete('/:id', authenticate, validate({ params: schemas.departmentIdParam }), departmentController.remove);
//router.post('/', authenticate, authorize('dept:add'), validate({ body: schemas.createDepartmentSchema }), departmentController.create);

//router.put('/:id', authenticate, authorize('dept:edit'), validate({ params: schemas.departmentIdParam, body: schemas.updateDepartmentSchema }), departmentController.update);
//router.delete('/:id', authenticate, authorize('dept:delete'), validate({ params: schemas.departmentIdParam }), departmentController.remove);

module.exports = router;