const { traThanhCong, traLoi } = require('../01. Cau_hinh/phanHoi');
const dichVuModel = require('../04. Truy_van_du_lieu/dichVuModel');
const { layDanhSachKTV } = require('../04. Truy_van_du_lieu/taiKhoanModel');

async function layThucDonCongKhai(req, res) {
  try {
    const { maNhom, tuKhoa } = req.query;
    const [nhomDichVu, dichVu, congThem, phong, ktv] = await Promise.all([
      dichVuModel.layNhomDichVu(true),
      dichVuModel.layDanhSachDichVu({ maNhom, tuKhoa, chiDangBan: true }),
      dichVuModel.layDichVuCongThem(true),
      dichVuModel.layDanhSachPhong(true),
      layDanhSachKTV(),
    ]);
    return traThanhCong(res, 'Lấy danh sách dịch vụ Spa thành công', {
      nhomDichVu,
      dichVu,
      congThem,
      phong,
      ktv,
    });
  } catch (error) {
    return traLoi(res, `Lỗi tải dịch vụ: ${error.message}`, 500);
  }
}

async function layDanhSachQuanTri(req, res) {
  try {
    const [nhomDichVu, dichVu, congThem, phong] = await Promise.all([
      dichVuModel.layNhomDichVu(false),
      dichVuModel.layDanhSachDichVu({ chiDangBan: false }),
      dichVuModel.layDichVuCongThem(false),
      dichVuModel.layDanhSachPhong(false),
    ]);
    return traThanhCong(res, 'Lấy dữ liệu quản lý dịch vụ thành công', {
      nhomDichVu,
      dichVu,
      congThem,
      phong,
    });
  } catch (error) {
    return traLoi(res, `Lỗi tải danh sách quản trị: ${error.message}`, 500);
  }
}

async function themDichVu(req, res) {
  try {
    const { maNhom, tenDV, donGia } = req.body || {};
    if (!maNhom || !tenDV || donGia === undefined) {
      return traLoi(res, 'Vui lòng nhập đủ nhóm dịch vụ, tên dịch vụ và đơn giá', 400);
    }
    const maDV = await dichVuModel.themDichVu(req.body);
    return traThanhCong(res, 'Thêm dịch vụ mới thành công', { maDV }, 201);
  } catch (error) {
    return traLoi(res, `Lỗi thêm dịch vụ: ${error.message}`, 500);
  }
}

async function suaDichVu(req, res) {
  try {
    const maDV = Number(req.params.id);
    await dichVuModel.capNhatDichVu(maDV, req.body);
    return traThanhCong(res, 'Cập nhật dịch vụ thành công');
  } catch (error) {
    return traLoi(res, `Lỗi cập nhật dịch vụ: ${error.message}`, 500);
  }
}

async function doiTrangThaiDichVu(req, res) {
  try {
    const maDV = Number(req.params.id);
    const { trangThai } = req.body || {};
    await dichVuModel.capNhatTrangThaiDichVu(maDV, trangThai);
    return traThanhCong(res, 'Đã cập nhật trạng thái dịch vụ');
  } catch (error) {
    return traLoi(res, `Lỗi đổi trạng thái: ${error.message}`, 500);
  }
}

async function themCongThem(req, res) {
  try {
    const { tenCongThem, giaCongThem } = req.body || {};
    if (!tenCongThem || giaCongThem === undefined) {
      return traLoi(res, 'Vui lòng nhập tên và giá dịch vụ cộng thêm', 400);
    }
    const id = await dichVuModel.themDichVuCongThem({ tenCongThem, giaCongThem });
    return traThanhCong(res, 'Thêm dịch vụ cộng thêm thành công', { maCongThem: id }, 201);
  } catch (error) {
    return traLoi(res, `Lỗi thêm dịch vụ cộng thêm: ${error.message}`, 500);
  }
}

module.exports = {
  layThucDonCongKhai,
  layDanhSachQuanTri,
  themDichVu,
  suaDichVu,
  doiTrangThaiDichVu,
  themCongThem,
};
