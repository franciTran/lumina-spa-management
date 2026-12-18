const { query } = require('../01. Cau_hinh/db');
const { traThanhCong, traLoi } = require('../01. Cau_hinh/phanHoi');

async function layDanhSachPhong(req, res) {
  try {
    const rows = await query(
      'SELECT MaPhong, TenPhong, LoaiPhong, TrangThaiPhong FROM PhongDichVu WHERE TrangThai = 1 ORDER BY MaPhong'
    );
    return traThanhCong(res, 'Lấy danh sách phòng thành công', rows);
  } catch (error) {
    return traLoi(res, `Lỗi tải danh sách phòng: ${error.message}`, 500);
  }
}

async function doiTrangThaiPhong(req, res) {
  try {
    const maPhong = Number(req.params.id);
    const { trangThaiPhong } = req.body || {};
    const hopLe = ['SanSang', 'DangPhucVu', 'BaoTri'];
    if (!hopLe.includes(trangThaiPhong)) {
      return traLoi(res, 'Trạng thái phòng không hợp lệ', 400);
    }
    await query('UPDATE PhongDichVu SET TrangThaiPhong = ? WHERE MaPhong = ?', [
      trangThaiPhong,
      maPhong,
    ]);
    return traThanhCong(res, 'Đã cập nhật trạng thái phòng');
  } catch (error) {
    return traLoi(res, `Lỗi cập nhật phòng: ${error.message}`, 500);
  }
}

module.exports = { layDanhSachPhong, doiTrangThaiPhong };
