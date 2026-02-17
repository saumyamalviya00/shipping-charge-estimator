const express = require('express');
const router = express.Router();
const shippingController = require('../controllers/shippingController');

router.get('/', shippingController.getShippingCharge);
router.post('/calculate', shippingController.calculateShippingCombined);

module.exports = router;

