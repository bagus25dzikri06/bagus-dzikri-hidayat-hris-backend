// src/modules/region/region.route.js
const express = require('express');

const EmployeeRepository = require('./employee.repository');
const createEmployeeService = require('./employee_bank_account.service');
const createEmployeeController = require('./employee.controller');
const schemas = require('./employee_bank_account.validator');

const AuthRepository = require('../auth/auth.repository');
const createAuthenticate = require('../../shared/middlewares/authenticate');
const authorize = require('../../shared/middlewares/authorize');
const validate = require('../../shared/middlewares/validate');

const employeeService = createEmployeeService(EmployeeRepository);
const employeeController = createEmployeeController(employeeService);
const authenticate = createAuthenticate(AuthRepository);

const router = express.Router();

router.get('/', validate({ query: schemas.listEmployeeQuery }), employeeController.getAll);
router.get('/:id', validate({ params: schemas.employeeIdParam }), employeeController.getById);
router.post('/', authenticate, validate({ body: schemas.createEmployeeSchema }), employeeController.create);

router.put('/:id', authenticate, validate({ params: schemas.employeeIdParam, body: schemas.updateEmployeeSchema }), employeeController.update);
router.delete('/:id', authenticate, validate({ params: schemas.employeeIdParam }), employeeController.remove);
//router.post('/', authenticate, authorize('dept:add'), validate({ body: schemas.createEmployeeSchema }), employeeController.create);

//router.put('/:id', authenticate, authorize('dept:edit'), validate({ params: schemas.employeeIdParam, body: schemas.updateEmployeeSchema }), employeeController.update);
//router.delete('/:id', authenticate, authorize('dept:delete'), validate({ params: schemas.employeeIdParam }), employeeController.remove);

module.exports = router;