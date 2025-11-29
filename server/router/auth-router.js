const express = require('express');
const authController = require('../controller/auth-controller');
const router = express.Router();
const registerSchema = require('../Validators/auth-validators');
const validate = require("../middleware/validate-middleware");
const authMiddleware = require('../middleware/auth-middleware');
const adminMiddleware = require('../middleware/admin-middleware');

router.route("/").get(authController.home);

router.route("/register").post(authController.register);

router.route("/login").post(authController.login);

router.route("/user").get(authMiddleware,adminMiddleware,authController.user);

module.exports = router;