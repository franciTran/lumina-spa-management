const bcrypt = require('bcryptjs');
const { traThanhCong, traLoi } = require('../01. Cau_hinh/phanHoi');
const taiKhoanModel = require('../04. Truy_van_du_lieu/taiKhoanModel');

async function layDanhSachNhanSuKhach(req, res) {
  try {
    const [nhanVien, khachHang] = await Promise.all([
      taiKhoanModel.layDanhSachNhanVien(),
      taiKhoanModel.layDanhSachKhachHang(req.query.q || ''),
    ]);
    return traThanhCong(res, 'Lấy danh sách nhân sự và hội viên thành công', {
      nhanVien,
      khachHang,
    });
  } catch (error) {
    return traLoi(res, `Lỗi tải dữ liệu: ${error.message}`, 500);
  }
}

async function traCuuKhachTheoSdt(req, res) {
  try {
    const sdt = (req.params.sdt || '').trim();
    if (!sdt) {
      return traLoi(res, 'Vui lòng nhập số điện thoại', 400);
    }
    const khach = await taiKhoanModel.timKhachTheoSdt(sdt);
    return traThanhCong(res, khach ? 'Tìm thấy hội viên' : 'Khách hàng mới', khach);
  } catch (error) {
    return traLoi(res, `Lỗi tra cứu khách hàng: ${error.message}`, 500);
  }
}

async function taoNhanVienMoi(req, res) {
  try {
    const { hoTen, soDienThoai, tenDangNhap, email, matKhau, chucVu, chuyenMon } = req.body || {};
    if (!hoTen || !soDienThoai || !tenDangNhap || !matKhau || !chucVu) {
      return traLoi(res, 'Vui lòng nhập đầy đủ thông tin nhân viên', 400);
    }
    const matKhauHash = await bcrypt.hash(String(matKhau), 10);
    const maNV = await taiKhoanModel.themNhanVien({
      hoTen,
      soDienThoai,
      tenDangNhap,
      email,
      matKhauHash,
      chucVu,
      chuyenMon,
    });
    return traThanhCong(res, 'Tạo tài khoản nhân viên thành công', { maNV }, 201);
  } catch (error) {
    return traLoi(res, `Lỗi tạo nhân viên: ${error.message}`, 400);
  }
}

async function doiTrangThaiNhanVien(req, res) {
  try {
    const maNV = Number(req.params.id);
    const { trangThai } = req.body || {};
    await taiKhoanModel.capNhatTrangThaiNhanVien(maNV, trangThai);
    return traThanhCong(res, 'Đã cập nhật trạng thái nhân viên');
  } catch (error) {
    return traLoi(res, `Lỗi cập nhật: ${error.message}`, 400);
  }
}

module.exports = {
  layDanhSachNhanSuKhach,
  traCuuKhachTheoSdt,
  taoNhanVienMoi,
  doiTrangThaiNhanVien,
};
