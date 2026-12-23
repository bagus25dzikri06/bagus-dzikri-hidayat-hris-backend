// src/modules/auth/auth.routes.js
const express = require('express');

const AuthRepository = require('./region.repository');
const createAuthService = require('./region.service');
const createAuthController = require('./region.controller');
const schemas = require('./region.validator');

const validate = require('../../shared/middlewares/validate');
const createAuthenticate = require('../../shared/middlewares/authenticate');
const authorize = require('../../shared/middlewares/authorize');

// Dependency Injection: Repository -> Service -> Controller
const authService = createAuthService(AuthRepository);
const authController = createAuthController(authService);
const authenticate = createAuthenticate(AuthRepository);

const router = express.Router();

// Public
router.post('/signup', validate(schemas.signupSchema), authController.signup);
router.post('/otp/send', validate(schemas.sendOtpSchema), authController.sendOtp);
router.post('/otp/verify', validate(schemas.verifyOtpSchema), authController.verifyOtp);
router.post('/login', validate(schemas.loginSchema), authController.login);
router.post('/refresh', validate(schemas.refreshSchema), authController.refresh);
router.post('/reset-password', validate(schemas.resetPasswordSchema), authController.passwordReset)

// Protected
router.post('/logout', authenticate, validate(schemas.logoutSchema), authController.logout);
router.get('/me', authenticate, authController.me);
router.patch('/update-password', authenticate, validate(schemas.updatePasswordSchema), authController.passwordChange)
router.get('/users', authenticate, authorize('user:read'), validate(schemas.listUsersQuery, 'query'), authController.getUsers);

module.exports = router;