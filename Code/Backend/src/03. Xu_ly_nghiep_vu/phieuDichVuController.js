const { traThanhCong, traLoi } = require('../01. Cau_hinh/phanHoi');
const { query } = require('../01. Cau_hinh/db');
const phieuModel = require('../04. Truy_van_du_lieu/phieuDichVuModel');

async function datLichKhachHang(req, res) {
  try {
    const { tenKhach, soDienThoai, thoiGianHen, maKTV, ghiChu, items } = req.body || {};
    if (!tenKhach || !soDienThoai) {
      return traLoi(res, 'Vui lòng nhập họ tên và số điện thoại để đặt lịch', 400);
    }
    if (!Array.isArray(items) || items.length === 0) {
      return traLoi(res, 'Vui lòng chọn ít nhất 1 dịch vụ', 400);
    }
    const ketQua = await phieuModel.taoPhieuDichVu({
      hinhThuc: 'DatLichTruoc',
      thoiGianHen: thoiGianHen ? new Date(thoiGianHen) : new Date(),
      tenKhach,
      soDienThoai,
      maKTV: maKTV || null,
      ghiChu,
      trangThaiKhoiTao: 'ChoXacNhan',
      daThanhToan: false,
      items,
    });
    return traThanhCong(res, 'Đặt lịch hẹn thành công! Chúng tôi sẽ xác nhận trong ít phút.', ketQua, 201);
  } catch (error) {
    return traLoi(res, error.message || 'Không thể tạo lịch hẹn', 400);
  }
}

async function taoPhieuTaiQuay(req, res) {
  try {
    const {
      soDienThoai,
      tenKhach,
      maKTV,
      maPhong,
      diemSuDung,
      phuongThucThanhToan,
      ghiChu,
      items,
    } = req.body || {};
    if (!Array.isArray(items) || items.length === 0) {
      return traLoi(res, 'Phiếu dịch vụ phải có ít nhất 1 liệu trình', 400);
    }
    const ketQua = await phieuModel.taoPhieuDichVu({
      maLeTan: req.nguoiDung?.maNV || null,
      maKTV: maKTV || null,
      maPhong: maPhong || null,
      hinhThuc: 'TaiQuay',
      tenKhach,
      soDienThoai,
      diemSuDung: Number(diemSuDung || 0),
      phuongThucThanhToan: phuongThucThanhToan || 'TienMat',
      daThanhToan: true,
      ghiChu,
      trangThaiKhoiTao: 'DangThucHien',
      items,
    });
    return traThanhCong(res, 'Tạo phiếu dịch vụ & thu tiền thành công', ketQua, 201);
  } catch (error) {
    return traLoi(res, error.message || 'Không thể tạo phiếu dịch vụ', 400);
  }
}

async function traCuuCongKhai(req, res) {
  try {
    const tuKhoa = String(req.query.q || '').trim();
    if (tuKhoa.length < 6) {
      return traThanhCong(res, 'Vui lòng nhập Mã phiếu hoặc Số điện thoại (tối thiểu 6 ký tự)', []);
    }
    const danhSach = await phieuModel.traCuuPhieuCongKhai(tuKhoa);
    return traThanhCong(res, 'Tra cứu lịch hẹn thành công', danhSach);
  } catch (error) {
    return traLoi(res, `Lỗi tra cứu: ${error.message}`, 500);
  }
}

async function layDanhSachQuanTri(req, res) {
  try {
    const { trangThai } = req.query;
    const maKTV = req.nguoiDung?.chucVu === 'KyThuatVien' ? req.nguoiDung.maNV : null;
    const danhSach = await phieuModel.layDanhSachPhieu({ trangThai, maKTV });
    return traThanhCong(res, 'Lấy danh sách phiếu dịch vụ thành công', danhSach);
  } catch (error) {
    return traLoi(res, `Lỗi tải danh sách phiếu: ${error.message}`, 500);
  }
}

async function doiTrangThaiPhieu(req, res) {
  try {
    const maPhieu = Number(req.params.id);
    const { trangThai, maKTV, maPhong } = req.body || {};
    const hopLe = ['ChoXacNhan', 'DaCheckIn', 'DangThucHien', 'HoanThanh', 'DaHuy'];
    if (!hopLe.includes(trangThai)) {
      return traLoi(res, 'Trạng thái không hợp lệ', 400);
    }
    await phieuModel.capNhatTrangThaiPhieu(maPhieu, trangThai, { maKTV, maPhong });
    return traThanhCong(res, 'Cập nhật trạng thái phiếu dịch vụ thành công');
  } catch (error) {
    return traLoi(res, error.message || 'Lỗi cập nhật trạng thái', 400);
  }
}

async function layDanhGiaCongKhai(req, res) {
  try {
    const danhGia = await query(
      `SELECT MaDanhGia, TenKhach, TenDichVu, SoSao, NoiDung, NgayTao
       FROM DanhGiaDichVu
       ORDER BY NgayTao DESC
       LIMIT 6`
    );
    return traThanhCong(res, 'Lấy đánh giá khách hàng thành công', danhGia);
  } catch (error) {
    return traLoi(res, `Lỗi tải đánh giá: ${error.message}`, 500);
  }
}

async function guiDanhGiaPhieu(req, res) {
  try {
    const maPhieu = Number(req.params.id);
    const { soSao, noiDung } = req.body || {};
    const sao = Number(soSao);
    if (!Number.isInteger(sao) || sao < 1 || sao > 5) {
      return traLoi(res, 'Số sao đánh giá phải từ 1 đến 5', 400);
    }
    if (!noiDung || String(noiDung).trim().length < 5) {
      return traLoi(res, 'Vui lòng nhập nhận xét tối thiểu 5 ký tự', 400);
    }
    const rows = await query(
      `SELECT p.MaPhieu, p.TrangThai, COALESCE(kh.HoTen, 'Khách hàng') AS TenKhach,
              (SELECT dv.TenDV FROM ChiTietDichVu ct JOIN DichVu dv ON dv.MaDV = ct.MaDV WHERE ct.MaPhieu = p.MaPhieu LIMIT 1) AS TenDV
       FROM LichHenPhieuDichVu p
       LEFT JOIN KhachHang kh ON kh.MaKH = p.MaKH
       WHERE p.MaPhieu = ?`,
      [maPhieu]
    );
    if (!rows.length) {
      return traLoi(res, 'Không tìm thấy phiếu dịch vụ', 404);
    }
    if (rows[0].TrangThai !== 'HoanThanh') {
      return traLoi(res, 'Chỉ có thể đánh giá sau khi liệu trình đã hoàn thành', 400);
    }
    const existed = await query('SELECT MaDanhGia FROM DanhGiaDichVu WHERE MaPhieu = ?', [maPhieu]);
    if (existed.length) {
      return traLoi(res, 'Phiếu dịch vụ này đã được đánh giá trước đó', 400);
    }
    await query(
      `INSERT INTO DanhGiaDichVu (MaPhieu, TenKhach, TenDichVu, SoSao, NoiDung)
       VALUES (?, ?, ?, ?, ?)`,
      [maPhieu, rows[0].TenKhach, rows[0].TenDV || 'Liệu trình Spa', sao, String(noiDung).trim()]
    );
    return traThanhCong(res, 'Cảm ơn bạn đã gửi đánh giá dịch vụ!', null, 201);
  } catch (error) {
    return traLoi(res, `Lỗi gửi đánh giá: ${error.message}`, 500);
  }
}

module.exports = {
  datLichKhachHang,
  taoPhieuTaiQuay,
  traCuuCongKhai,
  layDanhSachQuanTri,
  doiTrangThaiPhieu,
  layDanhGiaCongKhai,
  guiDanhGiaPhieu,
};
