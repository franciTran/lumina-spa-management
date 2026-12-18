const { query } = require('../01. Cau_hinh/db');

async function layNhaCungCap() {
  return query(
    `SELECT MaNCC, TenNCC, SoDienThoai, DiaChi, TrangThai
     FROM NhaCungCap
     ORDER BY MaNCC ASC`
  );
}

async function themNhaCungCap({ tenNCC, soDienThoai, diaChi }) {
  const result = await query(
    'INSERT INTO NhaCungCap (TenNCC, SoDienThoai, DiaChi) VALUES (?, ?, ?)',
    [tenNCC, soDienThoai, diaChi || null]
  );
  return result.insertId;
}

async function layDanhSachMyPham() {
  return query(
    `SELECT sp.MaSP, sp.MaNCC, ncc.TenNCC, sp.TenSP, sp.SoLuongTon, sp.DonViTinh, sp.MucCanhBao, sp.NgayCapNhat
     FROM MyPhamVatTu sp
     INNER JOIN NhaCungCap ncc ON ncc.MaNCC = sp.MaNCC
     ORDER BY (sp.SoLuongTon <= sp.MucCanhBao) DESC, sp.MaSP ASC`
  );
}

async function themMyPham({ maNCC, tenSP, soLuongTon, donViTinh, mucCanhBao }) {
  const result = await query(
    `INSERT INTO MyPhamVatTu (MaNCC, TenSP, SoLuongTon, DonViTinh, MucCanhBao)
     VALUES (?, ?, ?, ?, ?)`,
    [maNCC, tenSP, soLuongTon || 0, donViTinh, mucCanhBao || 5]
  );
  return result.insertId;
}

async function capNhatTonKho(maSP, soLuongThayDoi) {
  const rows = await query('SELECT SoLuongTon FROM MyPhamVatTu WHERE MaSP = ?', [maSP]);
  if (!rows.length) {
    throw new Error('Không tìm thấy sản phẩm trong kho');
  }
  const tonMoi = Number(rows[0].SoLuongTon) + Number(soLuongThayDoi);
  if (tonMoi < 0) {
    throw new Error('Số lượng tồn kho không đủ để xuất');
  }
  await query('UPDATE MyPhamVatTu SET SoLuongTon = ? WHERE MaSP = ?', [tonMoi, maSP]);
  return tonMoi;
}

module.exports = {
  layNhaCungCap,
  themNhaCungCap,
  layDanhSachMyPham,
  themMyPham,
  capNhatTonKho,
};
