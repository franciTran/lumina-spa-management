const express = require('express');
const {
  datLichKhachHang,
  taoPhieuTaiQuay,
  traCuuCongKhai,
  layDanhSachQuanTri,
  doiTrangThaiPhieu,
  layDanhGiaCongKhai,
  guiDanhGiaPhieu,
} = require('../03. Xu_ly_nghiep_vu/phieuDichVuController');
const { xacThucToken, chiChoPhepNhanVien } = require('../05. Xac_thuc_quyen/authMiddleware');

const router = express.Router();

router.post('/', datLichKhachHang);
router.get('/track', traCuuCongKhai);
router.get('/reviews', layDanhGiaCongKhai);
router.post('/:id/review', guiDanhGiaPhieu);

router.post('/pos', xacThucToken, chiChoPhepNhanVien('QuanLy', 'LeTan'), taoPhieuTaiQuay);
router.get('/', xacThucToken, chiChoPhepNhanVien('QuanLy', 'LeTan', 'KyThuatVien'), layDanhSachQuanTri);
router.patch('/:id/status', xacThucToken, chiChoPhepNhanVien('QuanLy', 'LeTan', 'KyThuatVien'), doiTrangThaiPhieu);

module.exports = router;
