const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { traThanhCong, traLoi } = require('../01. Cau_hinh/phanHoi');
const { timNhanVienTheoTenDangNhap } = require('../04. Truy_van_du_lieu/taiKhoanModel');

const NHAN_CONG = {
  QuanLy: 'Quản lý',
  LeTan: 'Lễ tân POS',
  KyThuatVien: 'Kỹ thuật viên',
  Kho: 'Thủ kho',
};

async function dangNhapNhanVien(req, res) {
  try {
    const { tenDangNhap, matKhau, chucVuCong } = req.body || {};
    if (!tenDangNhap || !matKhau) {
      return traLoi(res, 'Vui lòng nhập tên đăng nhập và mật khẩu', 400);
    }

    const nv = await timNhanVienTheoTenDangNhap(tenDangNhap.trim());
    if (!nv || !nv.TrangThai) {
      return traLoi(res, 'Tài khoản không tồn tại hoặc đã bị khóa', 401);
    }

    if (chucVuCong && nv.ChucVu !== chucVuCong) {
      return traLoi(
        res,
        `Tài khoản "${nv.TenDangNhap}" không có quyền truy cập cổng ${NHAN_CONG[chucVuCong] || chucVuCong}`,
        403
      );
    }

    const khop = await bcrypt.compare(String(matKhau), nv.MatKhauHash);
    if (!khop) {
      return traLoi(res, 'Mật khẩu không chính xác', 401);
    }

    const token = jwt.sign(
      {
        maNV: nv.MaNV,
        hoTen: nv.HoTen,
        chucVu: nv.ChucVu,
        loaiTaiKhoan: 'NhanVien',
      },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '12h' }
    );

    return traThanhCong(res, 'Đăng nhập thành công', {
      token,
      nhanVien: {
        maNV: nv.MaNV,
        hoTen: nv.HoTen,
        tenDangNhap: nv.TenDangNhap,
        chucVu: nv.ChucVu,
        chuyenMon: nv.ChuyenMon,
      },
    });
  } catch (error) {
    return traLoi(res, `Lỗi đăng nhập: ${error.message}`, 500);
  }
}

function thongTinToi(req, res) {
  return traThanhCong(res, 'Lấy thông tin tài khoản thành công', req.nguoiDung);
}

module.exports = { dangNhapNhanVien, thongTinToi };
