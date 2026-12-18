const { query } = require('../01. Cau_hinh/db');

async function layNhomDichVu(chiDangHoatDong = true) {
  const where = chiDangHoatDong ? 'WHERE TrangThai = 1' : '';
  return query(
    `SELECT MaNhom, TenNhom, MoTa, ThuTuHienThi, TrangThai
     FROM NhomDichVu
     ${where}
     ORDER BY ThuTuHienThi ASC, MaNhom ASC`
  );
}

async function layDanhSachDichVu({ maNhom = null, tuKhoa = '', chiDangBan = true } = {}) {
  const dieuKien = [];
  const params = [];
  if (chiDangBan) {
    dieuKien.push('dv.TrangThai = 1 AND ndv.TrangThai = 1');
  }
  if (maNhom) {
    dieuKien.push('dv.MaNhom = ?');
    params.push(Number(maNhom));
  }
  if (tuKhoa && tuKhoa.trim()) {
    dieuKien.push('(dv.TenDV LIKE ? OR dv.MoTa LIKE ?)');
    const like = `%${tuKhoa.trim()}%`;
    params.push(like, like);
  }
  const whereSql = dieuKien.length ? `WHERE ${dieuKien.join(' AND ')}` : '';
  return query(
    `SELECT dv.MaDV, dv.MaNhom, ndv.TenNhom, dv.TenDV, dv.MoTa, dv.DonGia,
            dv.ThoiLuongMacDinh, dv.PhuThu60Phut, dv.PhuThu90Phut,
            dv.HinhAnh, dv.LaNoiBat, dv.TrangThai, dv.NgayTao
     FROM DichVu dv
     INNER JOIN NhomDichVu ndv ON ndv.MaNhom = dv.MaNhom
     ${whereSql}
     ORDER BY dv.LaNoiBat DESC, dv.MaDV ASC`,
    params
  );
}

async function layDichVuCongThem(chiDangBan = true) {
  const where = chiDangBan ? 'WHERE TrangThai = 1' : '';
  return query(
    `SELECT MaCongThem, TenCongThem, GiaCongThem, TrangThai
     FROM DichVuCongThem
     ${where}
     ORDER BY MaCongThem ASC`
  );
}

async function layDanhSachPhong(chiHoatDong = true) {
  const where = chiHoatDong ? 'WHERE TrangThai = 1' : '';
  return query(
    `SELECT MaPhong, TenPhong, LoaiPhong, TrangThaiPhong, TrangThai
     FROM PhongDichVu
     ${where}
     ORDER BY MaPhong ASC`
  );
}

async function themDichVu(payload) {
  const result = await query(
    `INSERT INTO DichVu (MaNhom, TenDV, MoTa, DonGia, ThoiLuongMacDinh, PhuThu60Phut, PhuThu90Phut, HinhAnh, LaNoiBat)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      payload.maNhom,
      payload.tenDV,
      payload.moTa || null,
      payload.donGia,
      payload.thoiLuongMacDinh || 45,
      payload.phuThu60Phut ?? 120000,
      payload.phuThu90Phut ?? 250000,
      payload.hinhAnh || null,
      payload.laNoiBat ? 1 : 0,
    ]
  );
  return result.insertId;
}

async function capNhatDichVu(maDV, payload) {
  await query(
    `UPDATE DichVu
     SET MaNhom = ?, TenDV = ?, MoTa = ?, DonGia = ?, ThoiLuongMacDinh = ?,
         PhuThu60Phut = ?, PhuThu90Phut = ?, HinhAnh = ?, LaNoiBat = ?, TrangThai = ?
     WHERE MaDV = ?`,
    [
      payload.maNhom,
      payload.tenDV,
      payload.moTa || null,
      payload.donGia,
      payload.thoiLuongMacDinh || 45,
      payload.phuThu60Phut ?? 120000,
      payload.phuThu90Phut ?? 250000,
      payload.hinhAnh || null,
      payload.laNoiBat ? 1 : 0,
      payload.trangThai === undefined ? 1 : payload.trangThai ? 1 : 0,
      maDV,
    ]
  );
}

async function capNhatTrangThaiDichVu(maDV, trangThai) {
  await query('UPDATE DichVu SET TrangThai = ? WHERE MaDV = ?', [trangThai ? 1 : 0, maDV]);
}

async function themDichVuCongThem({ tenCongThem, giaCongThem }) {
  const result = await query(
    'INSERT INTO DichVuCongThem (TenCongThem, GiaCongThem) VALUES (?, ?)',
    [tenCongThem, giaCongThem]
  );
  return result.insertId;
}

async function capNhatTrangThaiCongThem(maCongThem, trangThai) {
  await query('UPDATE DichVuCongThem SET TrangThai = ? WHERE MaCongThem = ?', [
    trangThai ? 1 : 0,
    maCongThem,
  ]);
}

module.exports = {
  layNhomDichVu,
  layDanhSachDichVu,
  layDichVuCongThem,
  layDanhSachPhong,
  themDichVu,
  capNhatDichVu,
  capNhatTrangThaiDichVu,
  themDichVuCongThem,
  capNhatTrangThaiCongThem,
};
