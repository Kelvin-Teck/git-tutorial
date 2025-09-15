const express = require('express');
const router = express.Router();
const { userStatus } = require('../controllers/user');

router.get('/', userStatus)






module.exports = router;