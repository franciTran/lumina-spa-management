const { traThanhCong, traLoi } = require('../01. Cau_hinh/phanHoi');
const { layBaoCaoTongQuan } = require('../04. Truy_van_du_lieu/baoCaoModel');

async function layTongQuan(req, res) {
  try {
    const data = await layBaoCaoTongQuan();
    return traThanhCong(res, 'Lấy báo cáo tổng quan thành công', data);
  } catch (error) {
    return traLoi(res, `Lỗi tải báo cáo: ${error.message}`, 500);
  }
}

module.exports = { layTongQuan };
