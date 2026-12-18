import { useEffect, useState } from 'react';
import { RefreshCw, BedDouble } from 'lucide-react';
import { phieuDichVuService } from '../05. Goi_API/phieuDichVuService';
import { quanTriService } from '../05. Goi_API/quanTriService';
import { dichVuService } from '../05. Goi_API/dichVuService';
import {
  dinhDangNgayGio,
  dinhDangTien,
  NHAN_LUC_TAY,
  NHAN_TRANG_THAI_PHIEU,
} from '../01. Hinh_anh_tai_nguyen/dinhDang';
import { useAuth } from '../06. Trang_thai_chung/AuthContext';
import { useToast } from '../06. Trang_thai_chung/ToastContext';

const NHAN_PHONG = {
  SanSang: { label: 'Sẵn sàng', dot: 'bg-emerald-500', cls: 'bg-emerald-50 text-emerald-700' },
  DangPhucVu: { label: 'Đang phục vụ', dot: 'bg-amber-500', cls: 'bg-amber-50 text-amber-700' },
  BaoTri: { label: 'Bảo trì / Dọn', dot: 'bg-gray-400', cls: 'bg-gray-100 text-gray-600' },
};

export default function TrangLichHenKTV() {
  const { nhanVien } = useAuth();
  const { hienThongBao } = useToast();
  const coQuyenDieuPhoi = ['QuanLy', 'LeTan'].includes(nhanVien?.chucVu);

  const [danhSach, setDanhSach] = useState([]);
  const [dsPhong, setDsPhong] = useState([]);
  const [dsKtv, setDsKtv] = useState([]);
  const [locTrangThai, setLocTrangThai] = useState('');

  const taiDuLieu = () => {
    phieuDichVuService
      .layDanhSachQuanTri(locTrangThai ? { trangThai: locTrangThai } : {})
      .then((res) => setDanhSach(res.data || []))
      .catch((err) => hienThongBao(err.message, 'error'));

    if (coQuyenDieuPhoi) {
      quanTriService.layPhong().then((res) => setDsPhong(res.data || [])).catch(() => {});
      dichVuService.layDichVuCongKhai().then((res) => setDsKtv(res.data?.ktv || [])).catch(() => {});
    }
  };

  useEffect(() => {
    taiDuLieu();
  }, [locTrangThai]);

  const doiTrangThai = async (maPhieu, trangThai, extra = {}) => {
    try {
      await phieuDichVuService.doiTrangThai(maPhieu, { trangThai, ...extra });
      hienThongBao('Đã cập nhật phiếu dịch vụ');
      taiDuLieu();
    } catch (err) {
      hienThongBao(err.message, 'error');
    }
  };

  const doiTrangThaiPhong = async (phong) => {
    const tiepTheo = phong.TrangThaiPhong === 'SanSang' ? 'BaoTri' : 'SanSang';
    try {
      await quanTriService.doiTrangThaiPhong(phong.MaPhong, tiepTheo);
      hienThongBao(`Đã chuyển ${phong.TenPhong} sang ${NHAN_PHONG[tiepTheo].label}`);
      taiDuLieu();
    } catch (err) {
      hienThongBao(err.message, 'error');
    }
  };

  return (
    <div className="w-full space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="text-[11px] uppercase tracking-[0.14em] font-semibold text-auralis-outline">
            Điều phối phòng & kỹ thuật viên
          </div>
          <h1 className="text-3xl font-medium text-auralis-onSurface mt-1">
            Lịch hẹn & Tiến trình phục vụ
          </h1>
        </div>

        <button
          type="button"
          onClick={taiDuLieu}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-auralis-border bg-white text-xs font-medium hover:border-black transition"
        >
          <RefreshCw className="w-3.5 h-3.5" /> Làm mới
        </button>
      </div>

      {/* Room Status Map (QuanLy & LeTan) */}
      {coQuyenDieuPhoi && dsPhong.length > 0 && (
        <div className="bg-white rounded-3xl border border-auralis-border p-6 shadow-card space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-medium text-auralis-onSurface">
              <BedDouble className="w-4 h-4" />
              <span>Sơ đồ Trạng thái Phòng / Giường ({dsPhong.length})</span>
            </div>
            <span className="text-xs text-auralis-outline">Bấm vào phòng để đổi Sẵn sàng / Bảo trì</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {dsPhong.map((ph) => {
              const tt = NHAN_PHONG[ph.TrangThaiPhong] || NHAN_PHONG.SanSang;
              return (
                <button
                  key={ph.MaPhong}
                  type="button"
                  onClick={() => doiTrangThaiPhong(ph)}
                  className="p-3.5 rounded-2xl bg-auralis-surfaceLow border border-auralis-border hover:border-black text-left transition space-y-2"
                >
                  <div className="text-xs font-medium text-auralis-onSurface truncate">{ph.TenPhong}</div>
                  <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium ${tt.cls}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${tt.dot}`} />
                    {tt.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div className="flex flex-wrap gap-2">
        {[
          { k: '', label: 'Tất cả' },
          { k: 'ChoXacNhan', label: 'Chờ xác nhận' },
          { k: 'DaCheckIn', label: 'Đã check-in' },
          { k: 'DangThucHien', label: 'Đang thực hiện' },
          { k: 'HoanThanh', label: 'Hoàn thành' },
        ].map((tab) => (
          <button
            key={tab.k}
            type="button"
            onClick={() => setLocTrangThai(tab.k)}
            className={`px-4 py-2 rounded-full text-xs font-medium transition ${
              locTrangThai === tab.k
                ? 'bg-black text-white'
                : 'bg-white border border-auralis-border text-auralis-muted hover:text-black'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {danhSach.map((p) => {
          const tt = NHAN_TRANG_THAI_PHIEU[p.TrangThai] || { nhan: p.TrangThai, mau: '' };
          return (
            <div
              key={p.MaPhieu}
              className="bg-white rounded-3xl border border-auralis-border p-6 shadow-card flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-semibold text-sm text-black">{p.MaHienThi}</span>
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${tt.mau}`}>
                      {tt.nhan}
                    </span>
                  </div>
                  <span className="text-base font-semibold text-black">{dinhDangTien(p.TongTien)}</span>
                </div>

                <div className="text-xs text-auralis-muted space-y-1">
                  <div>
                    Khách: <b className="text-auralis-onSurface">{p.TenKhachHang || 'Khách lẻ'}</b>{' '}
                    {p.SdtKhachHang ? `(${p.SdtKhachHang})` : ''}
                  </div>
                  <div>
                    Phòng: <b>{p.TenPhong || 'Chưa gán'}</b> • KTV: <b>{p.TenKTV || 'Chưa gán'}</b>
                  </div>
                  <div>Giờ hẹn: {dinhDangNgayGio(p.ThoiGianHen)}</div>
                </div>

                {coQuyenDieuPhoi && p.TrangThai !== 'HoanThanh' && p.TrangThai !== 'DaHuy' && (
                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <select
                      value={p.MaPhong || ''}
                      onChange={(e) => doiTrangThai(p.MaPhieu, p.TrangThai, { maPhong: Number(e.target.value) || null })}
                      className="px-2.5 py-1.5 rounded-xl border border-auralis-border bg-auralis-surfaceLow text-xs"
                    >
                      <option value="">-- Gán phòng --</option>
                      {dsPhong.map((ph) => (
                        <option key={ph.MaPhong} value={ph.MaPhong}>{ph.TenPhong}</option>
                      ))}
                    </select>
                    <select
                      value={p.MaKTV || ''}
                      onChange={(e) => doiTrangThai(p.MaPhieu, p.TrangThai, { maKTV: Number(e.target.value) || null })}
                      className="px-2.5 py-1.5 rounded-xl border border-auralis-border bg-auralis-surfaceLow text-xs"
                    >
                      <option value="">-- Gán KTV --</option>
                      {dsKtv.map((k) => (
                        <option key={k.MaNV} value={k.MaNV}>{k.HoTen}</option>
                      ))}
                    </select>
                  </div>
                )}

                <div className="space-y-1.5 pt-2 border-t border-auralis-border">
                  {p.chiTiet?.map((ct) => (
                    <div key={ct.MaChiTiet} className="text-xs bg-auralis-surfaceLow p-2.5 rounded-xl">
                      <div className="font-medium text-auralis-onSurface">
                        {ct.TenDV} ({ct.ThoiLuong}p) — Lực {NHAN_LUC_TAY[ct.LucTay]} • {ct.TinhDau}
                      </div>
                      {ct.congThem?.length > 0 && (
                        <div className="text-auralis-outline mt-0.5">
                          + {ct.congThem.map((a) => a.TenCongThem).join(', ')}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-2 pt-2 border-t border-auralis-border">
                {coQuyenDieuPhoi && p.TrangThai === 'ChoXacNhan' && (
                  <button
                    type="button"
                    onClick={() => doiTrangThai(p.MaPhieu, 'DaCheckIn')}
                    className="px-3.5 py-1.5 rounded-full bg-sky-600 text-white text-xs font-medium"
                  >
                    Xác nhận Check-in
                  </button>
                )}
                {(p.TrangThai === 'ChoXacNhan' || p.TrangThai === 'DaCheckIn') && (
                  <button
                    type="button"
                    onClick={() => doiTrangThai(p.MaPhieu, 'DangThucHien')}
                    className="px-3.5 py-1.5 rounded-full bg-emerald-600 text-white text-xs font-medium"
                  >
                    Bắt đầu thực hiện
                  </button>
                )}
                {p.TrangThai === 'DangThucHien' && (
                  <button
                    type="button"
                    onClick={() => doiTrangThai(p.MaPhieu, 'HoanThanh')}
                    className="px-3.5 py-1.5 rounded-full bg-black text-white text-xs font-medium"
                  >
                    Hoàn thành liệu trình
                  </button>
                )}
                {coQuyenDieuPhoi && p.TrangThai !== 'HoanThanh' && p.TrangThai !== 'DaHuy' && (
                  <button
                    type="button"
                    onClick={() => doiTrangThai(p.MaPhieu, 'DaHuy')}
                    className="px-3.5 py-1.5 rounded-full bg-rose-50 text-rose-600 border border-rose-200 text-xs font-medium"
                  >
                    Hủy
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
