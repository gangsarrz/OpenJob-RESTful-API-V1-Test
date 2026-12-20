const express = require('express');
const authController = require('../controllers/authController');
const validate = require('../middlewares/validate');
const { loginSchema, refreshTokenSchema } = require('../validators/authValidator');

const router = express.Router();

router.post('/', validate(loginSchema), authController.login);
router.put('/', validate(refreshTokenSchema), authController.refresh);
router.delete('/', validate(refreshTokenSchema), authController.logout);

module.exports = router;