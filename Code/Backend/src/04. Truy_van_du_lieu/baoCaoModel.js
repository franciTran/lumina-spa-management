const { query } = require('../01. Cau_hinh/db');

async function layBaoCaoTongQuan() {
  const [thongKePhieu] = await query(
    `SELECT
       COALESCE(SUM(CASE WHEN DATE(NgayTao) = CURDATE() AND TrangThai <> 'DaHuy' THEN TongTien ELSE 0 END), 0) AS doanhThuHomNay,
       COUNT(CASE WHEN DATE(NgayTao) = CURDATE() AND TrangThai <> 'DaHuy' THEN 1 END) AS soPhieuHomNay,
       COUNT(CASE WHEN TrangThai IN ('ChoXacNhan', 'DaCheckIn') THEN 1 END) AS lichChoPhucVu,
       COUNT(CASE WHEN TrangThai = 'DangThucHien' THEN 1 END) AS dangThucHien
     FROM LichHenPhieuDichVu`
  );

  const [thongKeKho] = await query(
    `SELECT COUNT(*) AS soSanPhamSapHet
     FROM MyPhamVatTu
     WHERE SoLuongTon <= MucCanhBao`
  );

  const topDichVu = await query(
    `SELECT dv.MaDV, dv.TenDV, COUNT(ct.MaChiTiet) AS soLuot, COALESCE(SUM(ct.ThanhTien), 0) AS doanhThu
     FROM ChiTietDichVu ct
     INNER JOIN DichVu dv ON dv.MaDV = ct.MaDV
     INNER JOIN LichHenPhieuDichVu p ON p.MaPhieu = ct.MaPhieu
     WHERE p.TrangThai <> 'DaHuy'
     GROUP BY dv.MaDV, dv.TenDV
     ORDER BY soLuot DESC, doanhThu DESC
     LIMIT 5`
  );

  const doanhThu7Ngay = await query(
    `SELECT DATE(NgayTao) AS ngay, COALESCE(SUM(TongTien), 0) AS doanhThu, COUNT(*) AS soPhieu
     FROM LichHenPhieuDichVu
     WHERE TrangThai <> 'DaHuy' AND NgayTao >= DATE_SUB(CURDATE(), INTERVAL 6 DAY)
     GROUP BY DATE(NgayTao)
     ORDER BY ngay ASC`
  );

  return {
    doanhThuHomNay: Number(thongKePhieu?.doanhThuHomNay || 0),
    soPhieuHomNay: Number(thongKePhieu?.soPhieuHomNay || 0),
    lichChoPhucVu: Number(thongKePhieu?.lichChoPhucVu || 0),
    dangThucHien: Number(thongKePhieu?.dangThucHien || 0),
    soSanPhamSapHet: Number(thongKeKho?.soSanPhamSapHet || 0),
    topDichVu,
    doanhThu7Ngay,
  };
}

module.exports = { layBaoCaoTongQuan };
