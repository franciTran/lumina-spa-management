const express = require('express');
const { layThucDonCongKhai } = require('../03. Xu_ly_nghiep_vu/dichVuController');

const router = express.Router();

router.get('/services', layThucDonCongKhai);

module.exports = router;
