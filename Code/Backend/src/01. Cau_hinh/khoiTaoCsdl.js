const fs = require('fs');
const path = require('path');
const mysql = require('mysql2/promise');
const { taoCauHinhDb } = require('./db');

async function khoiTao() {
  const cfg = taoCauHinhDb(false);
  cfg.multipleStatements = true;

  const conn = await mysql.createConnection(cfg);
  try {
    const schemaPath = path.resolve(__dirname, '../../../../Csdl MySQL/01_tao_bang_mysql.sql');
    const seedPath = path.resolve(__dirname, '../../../../Csdl MySQL/02_du_lieu_mau_mysql.sql');

    const schemaSql = fs.readFileSync(schemaPath, 'utf8');
    await conn.query(schemaSql);
    console.log('Đã kiểm tra/tạo database "QuanLySpaDB" và 12 bảng từ 01_tao_bang_mysql.sql.');

    const [rows] = await conn.query('SELECT COUNT(*) AS count FROM QuanLySpaDB.DichVu');
    if (rows[0].count === 0) {
      const seedSql = fs.readFileSync(seedPath, 'utf8');
      await conn.query(seedSql);
      console.log('Đã nạp dữ liệu mẫu từ 02_du_lieu_mau_mysql.sql.');
    } else {
      console.log('Database đã có dữ liệu mẫu, bỏ qua bước nạp lại.');
    }
  } finally {
    await conn.end();
  }
}

khoiTao()
  .then(() => {
    console.log('Khởi tạo CSDL MySQL hoàn tất.');
    process.exit(0);
  })
  .catch((err) => {
    console.error('Lỗi khởi tạo CSDL MySQL:', err.message);
    process.exit(1);
  });
