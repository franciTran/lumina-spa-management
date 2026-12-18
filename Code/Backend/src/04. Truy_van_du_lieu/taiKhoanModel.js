const { query } = require('../01. Cau_hinh/db');

async function timNhanVienTheoTenDangNhap(tenDangNhap) {
  const rows = await query(
    `SELECT MaNV, HoTen, SoDienThoai, TenDangNhap, Email, MatKhauHash, ChucVu, ChuyenMon, TrangThai
     FROM NhanVien
     WHERE TenDangNhap = ?`,
    [tenDangNhap]
  );
  return rows[0] || null;
}

async function layDanhSachNhanVien() {
  return query(
    `SELECT MaNV, HoTen, SoDienThoai, TenDangNhap, Email, ChucVu, ChuyenMon, TrangThai, NgayTao
     FROM NhanVien
     ORDER BY MaNV ASC`
  );
}

async function layDanhSachKTV() {
  return query(
    `SELECT MaNV, HoTen, ChuyenMon
     FROM NhanVien
     WHERE ChucVu = 'KyThuatVien' AND TrangThai = 1
     ORDER BY HoTen ASC`
  );
}

async function themNhanVien({ hoTen, soDienThoai, tenDangNhap, email, matKhauHash, chucVu, chuyenMon }) {
  const result = await query(
    `INSERT INTO NhanVien (HoTen, SoDienThoai, TenDangNhap, Email, MatKhauHash, ChucVu, ChuyenMon)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [hoTen, soDienThoai, tenDangNhap, email || null, matKhauHash, chucVu, chuyenMon || null]
  );
  return result.insertId;
}

async function capNhatTrangThaiNhanVien(maNV, trangThai) {
  await query('UPDATE NhanVien SET TrangThai = ? WHERE MaNV = ?', [trangThai ? 1 : 0, maNV]);
}

async function timKhachTheoSdt(soDienThoai) {
  const rows = await query(
    `SELECT MaKH, HoTen, SoDienThoai, DiemTichLuy, HangThe, GhiChuDa, TrangThai, NgayTao
     FROM KhachHang
     WHERE SoDienThoai = ?`,
    [soDienThoai]
  );
  return rows[0] || null;
}

async function layDanhSachKhachHang(tuKhoa = '') {
  const like = `%${tuKhoa.trim()}%`;
  return query(
    `SELECT MaKH, HoTen, SoDienThoai, DiemTichLuy, HangThe, GhiChuDa, TrangThai, NgayTao
     FROM KhachHang
     WHERE (? = '' OR HoTen LIKE ? OR SoDienThoai LIKE ?)
     ORDER BY DiemTichLuy DESC, MaKH DESC`,
    [tuKhoa.trim(), like, like]
  );
}

async function taoKhachHang({ hoTen, soDienThoai, ghiChuDa }) {
  const result = await query(
    `INSERT INTO KhachHang (HoTen, SoDienThoai, DiemTichLuy, HangThe, GhiChuDa)
     VALUES (?, ?, 0, 'Thuong', ?)`,
    [hoTen, soDienThoai, ghiChuDa || null]
  );
  return result.insertId;
}

module.exports = {
  timNhanVienTheoTenDangNhap,
  layDanhSachNhanVien,
  layDanhSachKTV,
  themNhanVien,
  capNhatTrangThaiNhanVien,
  timKhachTheoSdt,
  layDanhSachKhachHang,
  taoKhachHang,
};
