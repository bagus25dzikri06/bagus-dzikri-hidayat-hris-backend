// src/modules/region/region.route.js
const express = require('express');

const AttendanceRepository = require('./attendance.repository');
const createAttendanceService = require('./attendance.service');
const createAttendanceController = require('./attendance.controller');
const schemas = require('./attendance.validator');

const AuthRepository = require('../../account/auth/auth.repository');
const createAuthenticate = require('../../../shared/middlewares/authenticate');
const authorize = require('../../../shared/middlewares/authorize');
const validate = require('../../../shared/middlewares/validate');

const attendanceService = createAttendanceService(AttendanceRepository);
const attendanceController = createAttendanceController(attendanceService);
const authenticate = createAuthenticate(AuthRepository);

const router = express.Router();

router.get('/', authenticate, validate({ query: schemas.listAttendanceQuery }), attendanceController.getAll);
router.get('/:id', authenticate, validate({ params: schemas.attendanceIdParam }), attendanceController.getById);
router.post('/', authenticate, validate({ body: schemas.createAttendanceSchema }), attendanceController.create);

router.put('/:id', authenticate, validate({ params: schemas.attendanceIdParam, body: schemas.updateAttendanceSchema }), attendanceController.update);
router.delete('/:id', authenticate, validate({ params: schemas.attendanceIdParam }), attendanceController.remove);
/*router.get('/', authenticate, authorize('emp:read'), validate({ query: schemas.listBankAccountQuery }), employeeBankAccountController.getAll);
router.get('/:id', authenticate, authorize('emp:read'), validate({ params: schemas.bankAccountIdParam }), employeeBankAccountController.getById);
router.post('/', authenticate, validate({ body: schemas.createBankAccountSchema }), employeeBankAccountController.create);

router.put('/:id', authenticate, validate({ params: schemas.bankAccountIdParam, body: schemas.updateBankAccountSchema }), employeeBankAccountController.update);
router.delete('/:id', authenticate, validate({ params: schemas.bankAccountIdParam }), employeeBankAccountController.remove);*/

module.exports = router;