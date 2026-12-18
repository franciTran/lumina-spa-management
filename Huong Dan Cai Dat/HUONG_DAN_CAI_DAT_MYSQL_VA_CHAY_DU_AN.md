# HƯỚNG DẪN CÀI ĐẶT MYSQL & CHẠY DỰ ÁN LUMINA SPA

## 1. Cấu trúc thư mục dự án
- `Csdl MySQL\01_tao_bang_mysql.sql`: Tạo database `QuanLySpaDB` và 12 bảng chuẩn MySQL 8.0+.
- `Csdl MySQL\02_du_lieu_mau_mysql.sql`: Nạp dữ liệu mẫu (nhân viên, hội viên, dịch vụ spa, add-on, phòng, mỹ phẩm kho, phiếu dịch vụ mẫu).
- `Code\Backend\`: API Node.js + Express + `mysql2` (cổng `5000`).
- `Code\Frontend\`: Giao diện React + Vite + Tailwind CSS (cổng `5173`).

---

## 2. Nạp cơ sở dữ liệu vào MySQL (chọn 1 trong 2 cách)

### Cách A: Chạy thủ công trên MySQL Workbench / phpMyAdmin / DBeaver
1. Mở MySQL Workbench hoặc phpMyAdmin.
2. Mở và chạy toàn bộ file `Csdl MySQL\01_tao_bang_mysql.sql`.
3. Tiếp tục mở và chạy toàn bộ file `Csdl MySQL\02_du_lieu_mau_mysql.sql`.
4. Kiểm tra thấy database `QuanLySpaDB` có đủ **12 bảng**.

### Cách B: Chạy tự động từ Backend
1. Mở file `Code\Backend\.env` và điền thông tin kết nối MySQL của máy bạn:
   ```env
   PORT=5000
   DB_HOST=localhost
   DB_PORT=3306
   DB_USER=root
   DB_PASSWORD=mat_khau_mysql_cua_ban
   DB_NAME=QuanLySpaDB
   JWT_SECRET=lumina_spa_secret_key_change_me
   ```
2. Mở Command Prompt (`cmd`) tại `Code\Backend` và chạy:
   ```cmd
   npm install
   npm run db:init
   ```

---

## 3. Chạy Backend và Frontend

Mở 2 cửa sổ `cmd` song song:

**Cửa sổ 1 (`Code\Backend`):**
```cmd
npm install
npm start
```
> Thành công khi thấy: `Server running on http://localhost:5000`
> Kiểm tra kết nối MySQL tại: `http://localhost:5000/api/health`

**Cửa sổ 2 (`Code\Frontend`):**
```cmd
npm install
npm run dev
```
> Thành công khi thấy: `Local: http://localhost:5173/`

---

## 4. Tài khoản thử nghiệm (Mật khẩu chung: `123456`)
- `quanly`: Quản lý (xem tổng quan, dịch vụ, POS, lịch hẹn, kho, nhân sự).
- `letan`: Lễ tân (tạo phiếu POS, tra cứu SĐT hội viên `0912345678`, điều phối check-in).
- `ktv1`: Kỹ thuật viên (xem lịch hẹn được phân công, cập nhật trạng thái liệu trình).
- `kho`: Thủ kho (quản lý mỹ phẩm, tinh dầu, nhập/xuất tồn kho).
