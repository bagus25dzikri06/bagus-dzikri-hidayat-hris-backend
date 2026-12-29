// src/modules/region/region.route.js
const express = require('express');

const OvertimeRepository = require('./overtime.repository');
const createOvertimeService = require('./overtime.service');
const createOvertimeController = require('./overtime.controller');
const schemas = require('./overtime.validator');

const AuthRepository = require('../../account/auth/auth.repository');
const createAuthenticate = require('../../../shared/middlewares/authenticate');
const authorize = require('../../../shared/middlewares/authorize');
const validate = require('../../../shared/middlewares/validate');

const overtimeService = createOvertimeService(OvertimeRepository);
const overtimeController = createOvertimeController(overtimeService);
const authenticate = createAuthenticate(AuthRepository);

const router = express.Router();

router.get('/', authenticate, validate({ query: schemas.listAttendanceQuery }), overtimeController.getAll);
router.get('/:id', authenticate, validate({ params: schemas.attendanceIdParam }), overtimeController.getById);
router.post('/', authenticate, validate({ body: schemas.createAttendanceSchema }), overtimeController.create);

router.put('/:id', authenticate, validate({ params: schemas.attendanceIdParam, body: schemas.updateAttendanceSchema }), overtimeController.update);
router.delete('/:id', authenticate, validate({ params: schemas.attendanceIdParam }), overtimeController.remove);
/*router.get('/', authenticate, authorize('emp:read'), validate({ query: schemas.listBankAccountQuery }), employeeBankAccountController.getAll);
router.get('/:id', authenticate, authorize('emp:read'), validate({ params: schemas.bankAccountIdParam }), employeeBankAccountController.getById);
router.post('/', authenticate, validate({ body: schemas.createBankAccountSchema }), employeeBankAccountController.create);

router.put('/:id', authenticate, validate({ params: schemas.bankAccountIdParam, body: schemas.updateBankAccountSchema }), employeeBankAccountController.update);
router.delete('/:id', authenticate, validate({ params: schemas.bankAccountIdParam }), employeeBankAccountController.remove);*/

module.exports = router;