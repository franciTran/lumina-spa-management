const { traThanhCong, traLoi } = require('../01. Cau_hinh/phanHoi');
const khoModel = require('../04. Truy_van_du_lieu/khoModel');

async function layDuLieuKho(req, res) {
  try {
    const [nhaCungCap, myPham] = await Promise.all([
      khoModel.layNhaCungCap(),
      khoModel.layDanhSachMyPham(),
    ]);
    return traThanhCong(res, 'Lấy dữ liệu kho mỹ phẩm thành công', { nhaCungCap, myPham });
  } catch (error) {
    return traLoi(res, `Lỗi tải kho: ${error.message}`, 500);
  }
}

async function themNhaCungCap(req, res) {
  try {
    const { tenNCC, soDienThoai, diaChi } = req.body || {};
    if (!tenNCC || !soDienThoai) {
      return traLoi(res, 'Vui lòng nhập tên nhà cung cấp và số điện thoại', 400);
    }
    const maNCC = await khoModel.themNhaCungCap({ tenNCC, soDienThoai, diaChi });
    return traThanhCong(res, 'Thêm nhà cung cấp thành công', { maNCC }, 201);
  } catch (error) {
    return traLoi(res, `Lỗi thêm nhà cung cấp: ${error.message}`, 400);
  }
}

async function themMyPham(req, res) {
  try {
    const { maNCC, tenSP, soLuongTon, donViTinh, mucCanhBao } = req.body || {};
    if (!maNCC || !tenSP || !donViTinh) {
      return traLoi(res, 'Vui lòng nhập đầy đủ thông tin mỹ phẩm/vật tư', 400);
    }
    const maSP = await khoModel.themMyPham({ maNCC, tenSP, soLuongTon, donViTinh, mucCanhBao });
    return traThanhCong(res, 'Thêm mỹ phẩm mới thành công', { maSP }, 201);
  } catch (error) {
    return traLoi(res, `Lỗi thêm mỹ phẩm: ${error.message}`, 400);
  }
}

async function dieuChinhTonKho(req, res) {
  try {
    const maSP = Number(req.params.id);
    const { soLuongThayDoi } = req.body || {};
    if (!soLuongThayDoi || Number(soLuongThayDoi) === 0) {
      return traLoi(res, 'Số lượng thay đổi phải khác 0', 400);
    }
    const tonMoi = await khoModel.capNhatTonKho(maSP, soLuongThayDoi);
    return traThanhCong(res, 'Cập nhật tồn kho thành công', { soLuongTon: tonMoi });
  } catch (error) {
    return traLoi(res, error.message || 'Lỗi điều chỉnh tồn kho', 400);
  }
}

module.exports = {
  layDuLieuKho,
  themNhaCungCap,
  themMyPham,
  dieuChinhTonKho,
};
