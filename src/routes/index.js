// src/routes/index.js
const router = require('express').Router();

router.get('/health', (req, res) => res.json({ status: 'ok' }));
router.use('/auth/oauth', require('../modules/account/oauth')); 
router.use('/auth', require('../modules/account/auth'));

router.use('/region', require('../modules/hr/region'))
router.use('/country', require('../modules/hr/country'))
router.use('/location', require('../modules/hr/location'))
router.use('/department', require('../modules/hr/department'))
router.use('/job', require('../modules/hr/job'))
router.use('/employee', require('../modules/hr/employee'))
router.use('/employee-bank-account', require('../modules/hr/employee_bank_account'))
router.use('/dependent', require('../modules/hr/dependent'))

router.use('/trip', require('../modules/fin/business_trip'))
router.use('/attendance', require('../modules/fin/attendance'))
router.use('/overtime', require('../modules/fin/overtime'))
router.use('/run', require('../modules/fin/payroll_run'))
router.use('/transfer-batch', require('../modules/fin/payroll_transfer_batch'))

router.use('/saga', require('../modules/saga/saga_instance'))

module.exports = router;