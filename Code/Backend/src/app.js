const fs = require('fs');
const path = require('path');
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const { query } = require('./01. Cau_hinh/db');
const { traThanhCong, traLoi } = require('./01. Cau_hinh/phanHoi');
const authRoute = require('./02. Dinh_tuyen/authRoute');
const dichVuRoute = require('./02. Dinh_tuyen/dichVuRoute');
const phieuDichVuRoute = require('./02. Dinh_tuyen/phieuDichVuRoute');
const quanTriRoute = require('./02. Dinh_tuyen/quanTriRoute');

const app = express();
const PORT = process.env.PORT || 5000;
const THU_MUC_UPLOADS = path.join(__dirname, '../uploads');
if (!fs.existsSync(THU_MUC_UPLOADS)) {
  fs.mkdirSync(THU_MUC_UPLOADS, { recursive: true });
}

app.use(cors());
app.use(express.json({ limit: '8mb' }));
app.use('/uploads', express.static(THU_MUC_UPLOADS));

app.get('/api/health', async (req, res) => {
  try {
    const rows = await query('SELECT DATABASE() AS databaseName');
    return traThanhCong(res, 'API Hệ thống Quản lý Tiệm Spa và MySQL đang hoạt động', {
      status: 'ok',
      database: rows[0]?.databaseName || 'QuanLySpaDB',
    });
  } catch (error) {
    return traLoi(res, 'Không kết nối được MySQL', 500, { error: error.message });
  }
});

app.use('/api/auth', authRoute);
app.use('/api', dichVuRoute);
app.use('/api/bookings', phieuDichVuRoute);
app.use('/api/admin', quanTriRoute);

app.use((req, res) => {
  return traLoi(res, `Không tìm thấy đường dẫn ${req.originalUrl}`, 404);
});

app.use((err, req, res, next) => {
  console.error('Lỗi máy chủ:', err);
  return traLoi(res, 'Đã xảy ra lỗi hệ thống, vui lòng thử lại sau', 500);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
