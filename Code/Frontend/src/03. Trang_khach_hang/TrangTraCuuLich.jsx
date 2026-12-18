import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, CalendarClock, ArrowUpRight, ShieldCheck, Star } from 'lucide-react';
import { phieuDichVuService } from '../05. Goi_API/phieuDichVuService';
import { useToast } from '../06. Trang_thai_chung/ToastContext';
import {
  dinhDangNgayGio,
  dinhDangTien,
  NHAN_TRANG_THAI_PHIEU,
} from '../01. Hinh_anh_tai_nguyen/dinhDang';

const BO_LOC_TRANG_THAI = [
  { key: '', label: 'Tất cả' },
  { key: 'ChoXacNhan', label: 'Chờ xác nhận' },
  { key: 'DaCheckIn', label: 'Đã check-in' },
  { key: 'DangThucHien', label: 'Đang thực hiện' },
  { key: 'HoanThanh', label: 'Hoàn thành' },
];

export default function TrangTraCuuLich() {
  const { hienThongBao } = useToast();
  const [tuKhoa, setTuKhoa] = useState('');
  const [danhSach, setDanhSach] = useState([]);
  const [daTimKiem, setDaTimKiem] = useState(false);
  const [locTrangThai, setLocTrangThai] = useState('');
  const [dangTai, setDangTai] = useState(false);
  const [loiNhap, setLoiNhap] = useState('');
  const [formDanhGia, setFormDanhGia] = useState({});

  const guiDanhGia = async (maPhieu) => {
    const fg = formDanhGia[maPhieu] || { soSao: 5, noiDung: '' };
    try {
      await phieuDichVuService.guiDanhGia(maPhieu, {
        soSao: fg.soSao || 5,
        noiDung: fg.noiDung || '',
      });
      hienThongBao('Cảm ơn bạn đã gửi đánh giá dịch vụ!');
      const res = await phieuDichVuService.traCuuCongKhai(tuKhoa.trim());
      setDanhSach(res.data || []);
    } catch (err) {
      hienThongBao(err.message, 'error');
    }
  };

  const xuLyTim = (e) => {
    e.preventDefault();
    const q = tuKhoa.trim();
    if (q.length < 6) {
      setLoiNhap('Vui lòng nhập Mã phiếu (VD: SPA261218-001) hoặc SĐT hợp lệ (ít nhất 6 ký tự).');
      return;
    }
    setLoiNhap('');
    setDangTai(true);
    setDaTimKiem(true);
    phieuDichVuService
      .traCuuCongKhai(q)
      .then((res) => setDanhSach(res.data || []))
      .finally(() => setDangTai(false));
  };

  const xoaTimKiem = () => {
    setTuKhoa('');
    setDanhSach([]);
    setDaTimKiem(false);
    setLocTrangThai('');
    setLoiNhap('');
  };

  const dsHienThi = useMemo(() => {
    if (!locTrangThai) return danhSach;
    return danhSach.filter((p) => p.TrangThai === locTrangThai);
  }, [danhSach, locTrangThai]);

  return (
    <div className="max-w-[1720px] mx-auto px-6 sm:px-10 lg:px-14 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
          <div className="bg-white rounded-3xl border border-auralis-border p-7 shadow-luxe space-y-6">
            <div className="flex items-start gap-3.5">
              <div className="w-11 h-11 rounded-2xl bg-auralis-surfaceContainer text-black flex items-center justify-center shrink-0">
                <CalendarClock className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h1 className="text-2xl font-medium text-auralis-onSurface">
                  Tra cứu Lịch hẹn
                </h1>
                <p className="text-xs text-auralis-muted leading-relaxed">
                  Nhập đúng Mã phiếu (VD: SPA261218-001) hoặc Số điện thoại đặt lịch của bạn.
                </p>
              </div>
            </div>

            <form onSubmit={xuLyTim} className="space-y-3">
              <div className="relative">
                <Search className="w-4 h-4 text-auralis-outline absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={tuKhoa}
                  onChange={(e) => setTuKhoa(e.target.value)}
                  placeholder="Nhập mã phiếu hoặc SĐT..."
                  className="w-full pl-11 pr-4 py-3 rounded-full border border-auralis-border bg-auralis-surfaceLow text-sm focus:outline-none focus:border-black"
                />
              </div>
              {loiNhap && <div className="text-xs text-rose-600 px-2">{loiNhap}</div>}
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="flex-1 py-3 rounded-full bg-black hover:bg-auralis-primaryContainer text-white text-sm font-medium transition"
                >
                  Tra cứu ngay
                </button>
                {daTimKiem && (
                  <button
                    type="button"
                    onClick={xoaTimKiem}
                    className="px-4 py-3 rounded-full bg-auralis-surfaceContainer text-xs font-medium text-auralis-onSurface hover:bg-auralis-surfaceHigh transition"
                  >
                    Xóa
                  </button>
                )}
              </div>
            </form>

            {daTimKiem && (
              <div className="pt-4 border-t border-auralis-border space-y-2.5">
                <div className="text-[11px] uppercase tracking-[0.08em] font-semibold text-auralis-outline">
                  Lọc theo trạng thái
                </div>
                <div className="flex flex-wrap gap-2">
                  {BO_LOC_TRANG_THAI.map((item) => (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => setLocTrangThai(item.key)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition ${
                        locTrangThai === item.key
                          ? 'bg-black text-white'
                          : 'bg-auralis-surfaceLow border border-auralis-border text-auralis-muted hover:text-black'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="pt-4 border-t border-auralis-border flex items-center justify-between text-xs">
              <span className="text-auralis-muted">Chưa có lịch hẹn?</span>
              <Link
                to="/dich-vu"
                className="inline-flex items-center gap-1 font-medium text-black hover:underline"
              >
                <span>Đặt lịch mới</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </aside>

        <div className="lg:col-span-8 space-y-5">
          {!daTimKiem ? (
            <div className="bg-white rounded-3xl border border-auralis-border p-12 sm:p-16 text-center space-y-4 shadow-card">
              <div className="w-12 h-12 rounded-2xl bg-auralis-surfaceLow border border-auralis-border flex items-center justify-center mx-auto">
                <ShieldCheck className="w-5 h-5 text-black" />
              </div>
              <h2 className="text-xl font-medium text-auralis-onSurface">
                Bảo mật thông tin khách hàng
              </h2>
              <p className="text-sm text-auralis-muted max-w-md mx-auto leading-relaxed">
                Để bảo vệ quyền riêng tư, hệ thống chỉ hiển thị lịch hẹn khi bạn nhập đúng <b>Mã phiếu</b> hoặc <b>Số điện thoại</b> đã dùng để đặt lịch.
              </p>
            </div>
          ) : dangTai ? (
            <div className="bg-white rounded-3xl border border-auralis-border p-14 text-center text-sm text-auralis-muted">
              Đang tải dữ liệu...
            </div>
          ) : dsHienThi.length === 0 ? (
            <div className="bg-white rounded-3xl border border-auralis-border p-14 text-center text-sm text-auralis-muted">
              Không tìm thấy lịch hẹn nào khớp với thông tin bạn vừa nhập.
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-medium text-auralis-onSurface">
                  Kết quả tra cứu ({dsHienThi.length})
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {dsHienThi.map((p) => {
                  const tt = NHAN_TRANG_THAI_PHIEU[p.TrangThai] || {
                    nhan: p.TrangThai,
                    mau: 'bg-auralis-surfaceContainer text-auralis-onSurface border-auralis-border',
                  };
                  return (
                    <div
                      key={p.MaPhieu}
                      className="bg-white rounded-3xl border border-auralis-border p-6 shadow-card flex flex-col justify-between gap-4 hover:border-black/30 transition"
                    >
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono font-semibold text-sm text-black">
                            {p.MaHienThi}
                          </span>
                          <span className={`px-3 py-0.5 rounded-full text-xs font-medium border ${tt.mau}`}>
                            {tt.nhan}
                          </span>
                        </div>

                        <div className="space-y-1">
                          <div className="text-sm text-auralis-onSurface font-medium">
                            {p.TenKhachHang || 'Khách lẻ'}
                          </div>
                          <div className="text-xs text-auralis-muted">
                            KTV: <span className="text-auralis-onSurface font-medium">{p.TenKTV || 'Đang sắp xếp'}</span>
                            {p.TenPhong ? ` • ${p.TenPhong}` : ''}
                          </div>
                          <div className="text-xs text-auralis-outline">
                            Giờ hẹn: {dinhDangNgayGio(p.ThoiGianHen)}
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {p.chiTiet?.map((ct) => (
                            <span
                              key={ct.MaChiTiet}
                              className="text-xs px-3 py-1 rounded-full bg-auralis-surfaceLow border border-auralis-border text-auralis-onSurface"
                            >
                              {ct.TenDV} ({ct.ThoiLuong}p)
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="pt-4 border-t border-auralis-border space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-auralis-outline">Tổng thanh toán</span>
                          <span className="text-lg font-semibold text-black">
                            {dinhDangTien(p.TongTien)}
                          </span>
                        </div>

                        {p.TrangThai === 'HoanThanh' && (
                          p.MaDanhGia ? (
                            <div className="p-3 rounded-2xl bg-auralis-surfaceLow border border-auralis-border text-xs space-y-1">
                              <div className="flex items-center gap-1 text-black font-medium">
                                {[...Array(p.SoSaoDanhGia || 5)].map((_, i) => (
                                  <Star key={i} className="w-3 h-3 fill-black" />
                                ))}
                                <span className="ml-1">Đã đánh giá</span>
                              </div>
                              <div className="text-auralis-muted">“{p.NoiDungDanhGia}”</div>
                            </div>
                          ) : (
                            <div className="p-3.5 rounded-2xl bg-auralis-surfaceLow border border-auralis-border space-y-2">
                              <div className="flex items-center justify-between">
                                <span className="text-xs font-medium text-black">Đánh giá trải nghiệm của bạn</span>
                                <div className="flex items-center gap-1">
                                  {[1, 2, 3, 4, 5].map((sao) => {
                                    const chon = (formDanhGia[p.MaPhieu]?.soSao || 5) >= sao;
                                    return (
                                      <button
                                        key={sao}
                                        type="button"
                                        onClick={() =>
                                          setFormDanhGia((prev) => ({
                                            ...prev,
                                            [p.MaPhieu]: { ...prev[p.MaPhieu], soSao: sao },
                                          }))
                                        }
                                      >
                                        <Star className={`w-3.5 h-3.5 ${chon ? 'fill-black text-black' : 'text-auralis-outlineVariant'}`} />
                                      </button>
                                    );
                                  })}
                                </div>
                              </div>
                              <div className="flex gap-2">
                                <input
                                  type="text"
                                  value={formDanhGia[p.MaPhieu]?.noiDung || ''}
                                  onChange={(e) =>
                                    setFormDanhGia((prev) => ({
                                      ...prev,
                                      [p.MaPhieu]: { ...prev[p.MaPhieu], noiDung: e.target.value },
                                    }))
                                  }
                                  placeholder="Chia sẻ cảm nhận sau liệu trình..."
                                  className="flex-1 px-3 py-1.5 rounded-full border border-auralis-border bg-white text-xs focus:outline-none focus:border-black"
                                />
                                <button
                                  type="button"
                                  onClick={() => guiDanhGia(p.MaPhieu)}
                                  className="px-4 py-1.5 rounded-full bg-black text-white text-xs font-medium"
                                >
                                  Gửi
                                </button>
                              </div>
                            </div>
                          )
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
