-- =========================================================================
-- DỮ LIỆU MẪU MYSQL: HỆ THỐNG QUẢN LÝ TIỆM SPA (LUMINA SPA & WELLNESS)
-- Chạy sau khi đã chạy 01_tao_bang_mysql.sql
-- Mật khẩu mặc định cho tất cả tài khoản nhân viên: 123456
-- =========================================================================

USE QuanLySpaDB;

-- 1. Nhân viên (3 tài khoản cho mỗi vai trò)
INSERT INTO NhanVien (HoTen, SoDienThoai, TenDangNhap, Email, MatKhauHash, ChucVu, ChuyenMon)
VALUES
  ('Trần Ngọc Lan', '0901112201', 'quanly', 'quanly@luminaspa.vn', '$2a$10$YNAYl2mGoGlunpOkmxkaTOrN0LN7ODezFOknOGW8SQ8lHHZN5F3Ky', 'QuanLy', 'Điều hành tổng hợp'),
  ('Nguyễn Minh Quân', '0901112211', 'quanly2', 'quanly2@luminaspa.vn', '$2a$10$YNAYl2mGoGlunpOkmxkaTOrN0LN7ODezFOknOGW8SQ8lHHZN5F3Ky', 'QuanLy', 'Quản lý vận hành'),
  ('Phạm Bảo Trâm', '0901112212', 'quanly3', 'quanly3@luminaspa.vn', '$2a$10$YNAYl2mGoGlunpOkmxkaTOrN0LN7ODezFOknOGW8SQ8lHHZN5F3Ky', 'QuanLy', 'Quản lý chất lượng'),
  ('Nguyễn Thảo Vy', '0901112202', 'letan', 'letan@luminaspa.vn', '$2a$10$l54sePLCWEBqs8x9Lbh.HuX/cSozwwm3HBOwEZKSok8MNOsCpCGMm', 'LeTan', 'Tư vấn liệu trình & POS'),
  ('Trần Khánh Linh', '0901112213', 'letan2', 'letan2@luminaspa.vn', '$2a$10$l54sePLCWEBqs8x9Lbh.HuX/cSozwwm3HBOwEZKSok8MNOsCpCGMm', 'LeTan', 'Lễ tân ca chiều'),
  ('Lê Ngọc Hân', '0901112214', 'letan3', 'letan3@luminaspa.vn', '$2a$10$l54sePLCWEBqs8x9Lbh.HuX/cSozwwm3HBOwEZKSok8MNOsCpCGMm', 'LeTan', 'Điều phối lịch hẹn'),
  ('Lê Thị Thu Hà', '0901112203', 'ktv1', 'ktv1@luminaspa.vn', '$2a$10$O41EWewnkwOKFEupKFh2UePbGtAdHHBX0z4gB8CmS8FyO4g3.uLf2', 'KyThuatVien', 'Chăm sóc da chuyên sâu'),
  ('Phạm Minh Châu', '0901112204', 'ktv2', 'ktv2@luminaspa.vn', '$2a$10$O41EWewnkwOKFEupKFh2UePbGtAdHHBX0z4gB8CmS8FyO4g3.uLf2', 'KyThuatVien', 'Massage trị liệu & Đá nóng'),
  ('Vũ Bảo Ngọc', '0901112205', 'ktv3', 'ktv3@luminaspa.vn', '$2a$10$O41EWewnkwOKFEupKFh2UePbGtAdHHBX0z4gB8CmS8FyO4g3.uLf2', 'KyThuatVien', 'Gội đầu dưỡng sinh'),
  ('Trần Mỹ Duyên', '0901112221', 'ktv4', 'ktv4@luminaspa.vn', '$2a$10$O41EWewnkwOKFEupKFh2UePbGtAdHHBX0z4gB8CmS8FyO4g3.uLf2', 'KyThuatVien', 'Thanh lọc da mụn chuẩn y khoa'),
  ('Nguyễn Ngọc Ánh', '0901112222', 'ktv5', 'ktv5@luminaspa.vn', '$2a$10$O41EWewnkwOKFEupKFh2UePbGtAdHHBX0z4gB8CmS8FyO4g3.uLf2', 'KyThuatVien', 'Phục hồi Vitamin C & Nâng cơ'),
  ('Hoàng Khánh Vân', '0901112223', 'ktv6', 'ktv6@luminaspa.vn', '$2a$10$O41EWewnkwOKFEupKFh2UePbGtAdHHBX0z4gB8CmS8FyO4g3.uLf2', 'KyThuatVien', 'Trị liệu Cổ Vai Gáy chuyên sâu'),
  ('Đặng Thu Thảo', '0901112224', 'ktv7', 'ktv7@luminaspa.vn', '$2a$10$O41EWewnkwOKFEupKFh2UePbGtAdHHBX0z4gB8CmS8FyO4g3.uLf2', 'KyThuatVien', 'Massage Thụy Điển thư giãn'),
  ('Bùi Lan Phương', '0901112225', 'ktv8', 'ktv8@luminaspa.vn', '$2a$10$O41EWewnkwOKFEupKFh2UePbGtAdHHBX0z4gB8CmS8FyO4g3.uLf2', 'KyThuatVien', 'Gội thảo mộc & Mặt nạ ngọc trai'),
  ('Lý Thanh Tâm', '0901112226', 'ktv9', 'ktv9@luminaspa.vn', '$2a$10$O41EWewnkwOKFEupKFh2UePbGtAdHHBX0z4gB8CmS8FyO4g3.uLf2', 'KyThuatVien', 'Tẩy tế bào chết Muối biển & Sữa tươi'),
  ('Võ Minh Thư', '0901112227', 'ktv10', 'ktv10@luminaspa.vn', '$2a$10$O41EWewnkwOKFEupKFh2UePbGtAdHHBX0z4gB8CmS8FyO4g3.uLf2', 'KyThuatVien', 'Xông hơi thảo dược & Ủ dưỡng yến mạch'),
  ('Đỗ Hoàng Nam', '0901112206', 'kho', 'kho@luminaspa.vn', '$2a$10$1TvSC6ib85OQxS0OTtdNKubmdybwX/3PE08/w.PTDkgPq9BDjCo5e', 'Kho', 'Quản lý mỹ phẩm & vật tư'),
  ('Bùi Tuấn Kiệt', '0901112215', 'kho2', 'kho2@luminaspa.vn', '$2a$10$1TvSC6ib85OQxS0OTtdNKubmdybwX/3PE08/w.PTDkgPq9BDjCo5e', 'Kho', 'Kiểm kê kho tinh dầu'),
  ('Ngô Gia Bảo', '0901112216', 'kho3', 'kho3@luminaspa.vn', '$2a$10$1TvSC6ib85OQxS0OTtdNKubmdybwX/3PE08/w.PTDkgPq9BDjCo5e', 'Kho', 'Nhập xuất vật tư ca tối')
ON DUPLICATE KEY UPDATE HoTen = VALUES(HoTen), MatKhauHash = VALUES(MatKhauHash);

-- 2. Khách hàng / Hội viên
INSERT INTO KhachHang (HoTen, SoDienThoai, DiemTichLuy, HangThe, GhiChuDa)
VALUES
  ('Nguyễn Minh Anh', '0912345678', 150, 'Vang', 'Da hỗn hợp thiên khô, thích tinh dầu oải hương'),
  ('Trần Bảo Hân', '0912345679', 80, 'Bac', 'Nhạy cảm vùng mũi, lực tay nhẹ'),
  ('Lê Quỳnh Chi', '0987654321', 45, 'Thuong', 'Thích gội đầu thảo dược ấm'),
  ('Phạm Gia Huy', '0933445566', 210, 'Vang', 'Đau mỏi vai gáy, ưu tiên lực tay mạnh'),
  ('Hoàng Mỹ Linh', '0977889900', 30, 'Thuong', 'Da dầu mụn, tránh tinh dầu dừa'),
  ('Đặng Thanh Trúc', '0909888777', 95, 'Bac', 'Không dị ứng mỹ phẩm')
ON DUPLICATE KEY UPDATE HoTen = VALUES(HoTen);

-- 3. Nhóm dịch vụ
INSERT INTO NhomDichVu (TenNhom, MoTa, ThuTuHienThi)
VALUES
  ('Chăm sóc da mặt', 'Liệu trình làm sạch sâu, phục hồi và trẻ hóa làn da', 1),
  ('Massage trị liệu', 'Thư giãn cơ bắp, giải tỏa căng thẳng vai gáy và toàn thân', 2),
  ('Gội đầu dưỡng sinh', 'Thảo mộc thiên nhiên kết hợp bấm huyệt đầu cổ vai gáy', 3),
  ('Chăm sóc Body & Spa', 'Tẩy tế bào chết, ủ dưỡng sáng mịn và xông hơi thảo dược', 4)
ON DUPLICATE KEY UPDATE MoTa = VALUES(MoTa);

-- 4. Dịch vụ Spa (10 dịch vụ)
INSERT INTO DichVu (MaNhom, TenDV, MoTa, DonGia, ThoiLuongMacDinh, PhuThu60Phut, PhuThu90Phut, HinhAnh, LaNoiBat)
VALUES
  (1, 'Chăm Sóc Da Chuyên Sâu OxyJet', 'Làm sạch sâu lỗ chân lông, cấp ẩm oxy tươi giúp da căng bóng rạng rỡ.', 390000, 45, 120000, 240000, 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80', 1),
  (1, 'Liệu Trình Phục Hồi Vitamin C', 'Làm sáng da, mờ thâm sạm và tăng sinh collagen tự nhiên.', 450000, 45, 130000, 260000, 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=800&q=80', 1),
  (1, 'Thanh Lọc Da Mụn Chuẩn Y Khoa', 'Hút bã nhờn, lấy nhân mụn êm dịu và chiếu ánh sáng sinh học kháng khuẩn.', 350000, 45, 100000, 200000, 'https://images.unsplash.com/photo-1552693673-1bf958298935?auto=format&fit=crop&w=800&q=80', 0),
  (2, 'Massage Đá Nóng Thảo Mộc', 'Đá bazan ấm kết hợp tinh dầu thiên nhiên giúp đả thông kinh lạc.', 420000, 60, 0, 180000, 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=800&q=80', 1),
  (2, 'Trị Liệu Cổ Vai Gáy Chuyên Sâu', 'Ấn huyệt vùng cổ vai gáy, giảm nhức mỏi tức thì cho dân văn phòng.', 320000, 45, 110000, 220000, 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=800&q=80', 1),
  (2, 'Massage Thụy Điển Thư Giãn', 'Động tác vuốt dài êm ái giúp giải phóng căng thẳng và ngủ ngon hơn.', 380000, 60, 0, 160000, 'https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&w=800&q=80', 0),
  (3, 'Gội Đầu Dưỡng Sinh Trung Hoa', 'Nước gội bồ kết sả chanh nấu mới mỗi ngày kết hợp massage đầu thư giãn.', 199000, 45, 80000, 150000, 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80', 0),
  (3, 'Gội Thảo Mộc & Đắp Mặt Nạ Ngọc Trai', 'Combo thư giãn kép vừa chăm sóc tóc mượt vừa dưỡng sáng da mặt.', 289000, 60, 0, 130000, 'https://images.unsplash.com/photo-1560750588-73207b1ef5b8?auto=format&fit=crop&w=800&q=80', 0),
  (4, 'Tẩy Tế Bào Chết Muối Biển & Sữa Tươi', 'Loại bỏ lớp sừng xỉn màu, giúp làn da toàn thân mềm mịn tức thì.', 360000, 45, 120000, 220000, 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80', 0),
  (4, 'Xông Hơi Thảo Dược & Ủ Dưỡng Yến Mạch', 'Thải độc cơ thể qua hơi thảo mộc ấm, phục hồi độ ẩm toàn thân.', 480000, 60, 0, 190000, 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=800&q=80', 0);

-- 5. Dịch vụ cộng thêm (Add-on)
INSERT INTO DichVuCongThem (TenCongThem, GiaCongThem)
VALUES
  ('Đắp mặt nạ vàng 24K', 90000),
  ('Chườm túi thảo dược ấm', 70000),
  ('Tinh dầu hoa nhài nguyên chất', 50000),
  ('Ủ tóc tinh chất bưởi non', 60000),
  ('Massage chân bấm huyệt 15 phút', 85000),
  ('Điện di tinh chất HA cấp ẩm', 110000),
  ('Xông hơi đá muối Himalaya', 95000),
  ('Đắp mắt giảm quầng thâm', 55000)
ON DUPLICATE KEY UPDATE GiaCongThem = VALUES(GiaCongThem);

-- 6. Phòng / Giường dịch vụ
INSERT INTO PhongDichVu (TenPhong, LoaiPhong, TrangThaiPhong)
VALUES
  ('Phòng VIP 01 (Hoa Sen)', 'VIP', 'SanSang'),
  ('Phòng VIP 02 (Thảo Mộc)', 'VIP', 'DangPhucVu'),
  ('Phòng Da 01', 'ChamSocDa', 'SanSang'),
  ('Phòng Da 02', 'ChamSocDa', 'DangPhucVu'),
  ('Giường Gội 01', 'GoiDau', 'SanSang'),
  ('Giường Gội 02', 'GoiDau', 'SanSang')
ON DUPLICATE KEY UPDATE LoaiPhong = VALUES(LoaiPhong);

-- 7. Nhà cung cấp mỹ phẩm
INSERT INTO NhaCungCap (TenNCC, SoDienThoai, DiaChi)
VALUES
  ('Công ty Mỹ Phẩm Thiên Nhiên An Nhiên', '02838112233', 'Quận 3, TP.HCM'),
  ('Tinh Dầu Thảo Mộc Đà Lạt Farm', '02633889900', 'TP. Đà Lạt, Lâm Đồng'),
  ('Dược Mỹ Phẩm Lumina Derma', '02839556677', 'Quận 1, TP.HCM'),
  ('Vật Tư Spa Việt Hàn', '02837445566', 'Quận 7, TP.HCM')
ON DUPLICATE KEY UPDATE SoDienThoai = VALUES(SoDienThoai);

-- 8. Mỹ phẩm & vật tư tồn kho
INSERT INTO MyPhamVatTu (MaNCC, TenSP, SoLuongTon, DonViTinh, MucCanhBao)
VALUES
  (3, 'Serum Vitamin C 20% Lumina (Chai 100ml)', 18.00, 'Chai', 5.00),
  (3, 'Tinh chất HA Cấp Ẩm Chuyên Sâu', 3.50, 'Chai', 5.00),
  (2, 'Tinh dầu Oải Hương nguyên chất (500ml)', 12.00, 'Chai', 4.00),
  (2, 'Tinh dầu Sả Chanh thư giãn (500ml)', 2.00, 'Chai', 4.00),
  (1, 'Mặt nạ vàng 24K Collagen', 45.00, 'Miếng', 15.00),
  (1, 'Nước gội Bồ Kết Thảo Dược (Can 5L)', 8.00, 'Can', 3.00),
  (4, 'Muối biển tẩy tế bào chết (Hũ 2kg)', 10.00, 'Hũ', 3.00),
  (4, 'Khăn cotton spa cao cấp (Bộ 10 cái)', 14.00, 'Bộ', 5.00)
ON DUPLICATE KEY UPDATE SoLuongTon = VALUES(SoLuongTon);

-- 9. Phiếu dịch vụ / Lịch hẹn mẫu
INSERT INTO LichHenPhieuDichVu (MaHienThi, MaLeTan, MaKTV, MaKH, MaPhong, HinhThuc, ThoiGianHen, TamTinh, DiemSuDung, TienGiamDiem, TongTien, TrangThai, GhiChu, NgayTao)
VALUES
  ('SPA261218-001', 2, 3, 1, 4, 'DatLichTruoc', NOW(), 510000, 0, 0, 510000, 'DangThucHien', 'Khách yêu cầu phòng yên tĩnh', DATE_SUB(NOW(), INTERVAL 45 MINUTE)),
  ('SPA261218-002', 2, 4, 4, 2, 'TaiQuay', NOW(), 490000, 20, 20000, 470000, 'DangThucHien', 'Tập trung vùng vai gáy', DATE_SUB(NOW(), INTERVAL 30 MINUTE)),
  ('SPA261218-003', 2, 5, 2, 5, 'DatLichTruoc', DATE_ADD(NOW(), INTERVAL 1 HOUR), 289000, 0, 0, 289000, 'ChoXacNhan', 'Khách đặt lịch online', NOW()),
  ('SPA261218-004', 2, 3, 3, 3, 'DatLichTruoc', DATE_ADD(NOW(), INTERVAL 30 MINUTE), 350000, 0, 0, 350000, 'DaCheckIn', 'Khách đã tới sảnh chờ', DATE_SUB(NOW(), INTERVAL 10 MINUTE)),
  ('SPA261218-005', 2, 4, 5, 1, 'TaiQuay', DATE_SUB(NOW(), INTERVAL 3 HOUR), 600000, 0, 0, 600000, 'HoanThanh', 'Khách rất hài lòng', DATE_SUB(NOW(), INTERVAL 3 HOUR)),
  ('SPA261218-006', 2, 5, 6, 6, 'TaiQuay', DATE_SUB(NOW(), INTERVAL 1 DAY), 259000, 0, 0, 259000, 'HoanThanh', NULL, DATE_SUB(NOW(), INTERVAL 1 DAY));

-- 10. Chi tiết dịch vụ trong phiếu
INSERT INTO ChiTietDichVu (MaPhieu, MaDV, ThoiLuong, SoLuong, LucTay, TinhDau, DonGia, ThanhTien, GhiChuDichVu)
VALUES
  (1, 1, 60, 1, 'Nhe', 'Oải hương', 510000, 510000, 'Da nhạy cảm vùng má'),
  (2, 4, 60, 1, 'Manh', 'Sả chanh', 420000, 420000, 'Đau mỏi vai'),
  (3, 8, 60, 1, 'Vua', 'Bưởi non', 289000, 289000, NULL),
  (4, 3, 45, 1, 'Nhe', 'Tràm trà', 350000, 350000, NULL),
  (5, 4, 90, 1, 'Vua', 'Oải hương', 600000, 600000, NULL),
  (6, 7, 45, 1, 'Vua', 'Bồ kết', 199000, 199000, NULL);

-- 11. Chi tiết dịch vụ cộng thêm
INSERT INTO ChiTietCongThem (MaChiTiet, MaCongThem, SoLuong, DonGiaCongThem)
VALUES
  (2, 2, 1, 70000),
  (6, 4, 1, 60000);

-- 12. Thanh toán
INSERT INTO ThanhToan (MaPhieu, PhuongThuc, SoTien, TrangThaiTT, NgayThanhToan)
VALUES
  (1, 'ChuyenKhoan', 510000, 'DaThanhToan', DATE_SUB(NOW(), INTERVAL 40 MINUTE)),
  (2, 'TienMat', 470000, 'DaThanhToan', DATE_SUB(NOW(), INTERVAL 25 MINUTE)),
  (3, 'TienMat', 289000, 'ChuaThanhToan', NULL),
  (4, 'ChuyenKhoan', 350000, 'DaThanhToan', DATE_SUB(NOW(), INTERVAL 5 MINUTE)),
  (5, 'The', 600000, 'DaThanhToan', DATE_SUB(NOW(), INTERVAL 2 HOUR)),
  (6, 'TienMat', 259000, 'DaThanhToan', DATE_SUB(NOW(), INTERVAL 1 DAY));
