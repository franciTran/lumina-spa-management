const jwt = require('jsonwebtoken');
const { traLoi } = require('../01. Cau_hinh/phanHoi');

function xacThucToken(req, res, next) {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null;
  if (!token) {
    return traLoi(res, 'Vui lòng đăng nhập để tiếp tục', 401);
  }
  try {
    req.nguoiDung = jwt.verify(token, process.env.JWT_SECRET);
    return next();
  } catch (error) {
    return traLoi(res, 'Phiên đăng nhập không hợp lệ hoặc đã hết hạn', 401);
  }
}

function chiChoPhepNhanVien(...chucVuChoPhep) {
  return (req, res, next) => {
    if (!req.nguoiDung || req.nguoiDung.loaiTaiKhoan !== 'NhanVien') {
      return traLoi(res, 'Chức năng này chỉ dành cho nhân viên tiệm Spa', 403);
    }
    if (chucVuChoPhep.length > 0 && !chucVuChoPhep.includes(req.nguoiDung.chucVu)) {
      return traLoi(res, 'Bạn không có quyền thực hiện thao tác này', 403);
    }
    return next();
  };
}

module.exports = {
  xacThucToken,
  chiChoPhepNhanVien,
};
