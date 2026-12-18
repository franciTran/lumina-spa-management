import { BrowserRouter, Navigate, Outlet, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './06. Trang_thai_chung/AuthContext';
import { ToastProvider } from './06. Trang_thai_chung/ToastContext';
import HeaderKhachHang from './02. Thanh_phan_giao_dien/HeaderKhachHang';
import FooterKhachHang from './02. Thanh_phan_giao_dien/FooterKhachHang';
import NutLienHeNhanh from './02. Thanh_phan_giao_dien/NutLienHeNhanh';
import BoCucQuanTri from './02. Thanh_phan_giao_dien/BoCucQuanTri';
import BaoVeDuongDan from './02. Thanh_phan_giao_dien/BaoVeDuongDan';
import TrangChu from './03. Trang_khach_hang/TrangChu';
import TrangDichVuDatLich from './03. Trang_khach_hang/TrangDichVuDatLich';
import TrangNhomLieuTrinh from './03. Trang_khach_hang/TrangNhomLieuTrinh';
import TrangKhongGian from './03. Trang_khach_hang/TrangKhongGian';
import TrangChuyenGia from './03. Trang_khach_hang/TrangChuyenGia';
import TrangHoiVien from './03. Trang_khach_hang/TrangHoiVien';
import TrangTraCuuLich from './03. Trang_khach_hang/TrangTraCuuLich';
import TrangDangNhapNhanVien from './04. Trang_quan_tri/TrangDangNhapNhanVien';
import TrangTongQuan from './04. Trang_quan_tri/TrangTongQuan';
import TrangPosTaiQuay from './04. Trang_quan_tri/TrangPosTaiQuay';
import TrangLichHenKTV from './04. Trang_quan_tri/TrangLichHenKTV';
import TrangQuanLyDichVu from './04. Trang_quan_tri/TrangQuanLyDichVu';
import TrangQuanLyKho from './04. Trang_quan_tri/TrangQuanLyKho';
import TrangQuanLyNhanSuKhach from './04. Trang_quan_tri/TrangQuanLyNhanSuKhach';

function KhungKhachHang() {
  return (
    <div className="min-h-screen flex flex-col bg-auralis-bg text-auralis-onSurface">
      <HeaderKhachHang />
      <main className="flex-1 w-full">
        <Outlet />
      </main>
      <NutLienHeNhanh />
      <FooterKhachHang />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <AuthProvider>
          <Routes>
            <Route element={<KhungKhachHang />}>
              <Route path="/" element={<TrangChu />} />
              <Route path="/dich-vu" element={<TrangDichVuDatLich />} />
              <Route path="/lieu-trinh/:slug" element={<TrangNhomLieuTrinh />} />
              <Route path="/khong-gian" element={<TrangKhongGian />} />
              <Route path="/chuyen-gia" element={<TrangChuyenGia />} />
              <Route path="/hoi-vien" element={<TrangHoiVien />} />
              <Route path="/tra-cuu-lich" element={<TrangTraCuuLich />} />
            </Route>

            <Route path="/quan-tri/dang-nhap" element={<TrangDangNhapNhanVien />} />
            <Route path="/quan-tri/dang-nhap/:vaiTro" element={<TrangDangNhapNhanVien />} />

            <Route
              path="/quan-tri"
              element={
                <BaoVeDuongDan>
                  <BoCucQuanTri />
                </BaoVeDuongDan>
              }
            >
              <Route
                index
                element={
                  <BaoVeDuongDan chucVuChoPhep={['QuanLy']}>
                    <TrangTongQuan />
                  </BaoVeDuongDan>
                }
              />
              <Route
                path="pos"
                element={
                  <BaoVeDuongDan chucVuChoPhep={['QuanLy', 'LeTan']}>
                    <TrangPosTaiQuay />
                  </BaoVeDuongDan>
                }
              />
              <Route
                path="lich-hen"
                element={
                  <BaoVeDuongDan chucVuChoPhep={['QuanLy', 'LeTan', 'KyThuatVien']}>
                    <TrangLichHenKTV />
                  </BaoVeDuongDan>
                }
              />
              <Route
                path="dich-vu"
                element={
                  <BaoVeDuongDan chucVuChoPhep={['QuanLy']}>
                    <TrangQuanLyDichVu />
                  </BaoVeDuongDan>
                }
              />
              <Route
                path="kho"
                element={
                  <BaoVeDuongDan chucVuChoPhep={['QuanLy', 'Kho']}>
                    <TrangQuanLyKho />
                  </BaoVeDuongDan>
                }
              />
              <Route
                path="nhan-su-khach"
                element={
                  <BaoVeDuongDan chucVuChoPhep={['QuanLy', 'LeTan']}>
                    <TrangQuanLyNhanSuKhach />
                  </BaoVeDuongDan>
                }
              />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AuthProvider>
      </ToastProvider>
    </BrowserRouter>
  );
}
