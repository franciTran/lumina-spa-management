const express = require('express');
const { layTongQuan } = require('../03. Xu_ly_nghiep_vu/baoCaoController');
const {
  layDanhSachQuanTri,
  themDichVu,
  suaDichVu,
  doiTrangThaiDichVu,
  themCongThem,
} = require('../03. Xu_ly_nghiep_vu/dichVuController');
const {
  layDuLieuKho,
  themNhaCungCap,
  themMyPham,
  dieuChinhTonKho,
} = require('../03. Xu_ly_nghiep_vu/khoController');
const {
  layDanhSachNhanSuKhach,
  traCuuKhachTheoSdt,
  taoNhanVienMoi,
  doiTrangThaiNhanVien,
} = require('../03. Xu_ly_nghiep_vu/nhanSuKhachHangController');
const { layDanhSachPhong, doiTrangThaiPhong } = require('../03. Xu_ly_nghiep_vu/phongController');
const { xacThucToken, chiChoPhepNhanVien } = require('../05. Xac_thuc_quyen/authMiddleware');

const router = express.Router();

router.use(xacThucToken);

router.get('/overview', chiChoPhepNhanVien('QuanLy'), layTongQuan);

router.get('/services', chiChoPhepNhanVien('QuanLy'), layDanhSachQuanTri);
router.post('/services', chiChoPhepNhanVien('QuanLy'), themDichVu);
router.put('/services/:id', chiChoPhepNhanVien('QuanLy'), suaDichVu);
router.patch('/services/:id/status', chiChoPhepNhanVien('QuanLy'), doiTrangThaiDichVu);
router.post('/addons', chiChoPhepNhanVien('QuanLy'), themCongThem);

router.get('/inventory', chiChoPhepNhanVien('QuanLy', 'Kho'), layDuLieuKho);
router.post('/suppliers', chiChoPhepNhanVien('Kho'), themNhaCungCap);
router.post('/inventory', chiChoPhepNhanVien('Kho'), themMyPham);
router.patch('/inventory/:id/adjust', chiChoPhepNhanVien('Kho'), dieuChinhTonKho);

router.get('/rooms', chiChoPhepNhanVien('QuanLy', 'LeTan'), layDanhSachPhong);
router.patch('/rooms/:id/status', chiChoPhepNhanVien('QuanLy', 'LeTan'), doiTrangThaiPhong);

router.get('/people', chiChoPhepNhanVien('QuanLy', 'LeTan'), layDanhSachNhanSuKhach);
router.get('/customers/lookup/:sdt', chiChoPhepNhanVien('QuanLy', 'LeTan'), traCuuKhachTheoSdt);
router.post('/staff', chiChoPhepNhanVien('QuanLy'), taoNhanVienMoi);
router.patch('/staff/:id/status', chiChoPhepNhanVien('QuanLy'), doiTrangThaiNhanVien);

module.exports = router;
