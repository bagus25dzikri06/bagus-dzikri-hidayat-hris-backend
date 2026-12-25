// src/routes/index.js
const router = require('express').Router();

router.get('/health', (req, res) => res.json({ status: 'ok' }));
router.use('/auth/oauth', require('../modules/oauth')); 
router.use('/auth', require('../modules/auth'));

router.use('/region', require('../modules/region'))
router.use('/country', require('../modules/country'))
router.use('/location', require('../modules/location'))
router.use('/department', require('../modules/department'))
router.use('/job', require('../modules/job'))
router.use('/employee', require('../modules/employee'))

module.exports = router;