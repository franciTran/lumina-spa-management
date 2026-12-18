const express = require('express');
const { dangNhapNhanVien, thongTinToi } = require('../03. Xu_ly_nghiep_vu/authController');
const { xacThucToken } = require('../05. Xac_thuc_quyen/authMiddleware');

const router = express.Router();

router.post('/login', dangNhapNhanVien);
router.get('/me', xacThucToken, thongTinToi);

module.exports = router;
