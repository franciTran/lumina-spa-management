import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, CalendarCheck, Trash2 } from 'lucide-react';
import { dichVuService } from '../05. Goi_API/dichVuService';
import { phieuDichVuService } from '../05. Goi_API/phieuDichVuService';
import { dinhDangTien, NHAN_LUC_TAY } from '../01. Hinh_anh_tai_nguyen/dinhDang';
import { useToast } from '../06. Trang_thai_chung/ToastContext';
import TheDichVu from '../02. Thanh_phan_giao_dien/TheDichVu';
import ModalTuyBienDichVu from '../02. Thanh_phan_giao_dien/ModalTuyBienDichVu';

export default function TrangDichVuDatLich() {
  const [searchParams] = useSearchParams();
  const { hienThongBao } = useToast();

  const [nhomDichVu, setNhomDichVu] = useState([]);
  const [dichVu, setDichVu] = useState([]);
  const [congThem, setCongThem] = useState([]);
  const [dsKtv, setDsKtv] = useState([]);

  const [maNhomChon, setMaNhomChon] = useState(searchParams.get('nhom') || '');
  const [tuKhoa, setTuKhoa] = useState(searchParams.get('tim') || '');
  const [dichVuDangChon, setDichVuDangChon] = useState(null);
  const [gioPhieu, setGioPhieu] = useState([]);

  const [tenKhach, setTenKhach] = useState('');
  const [soDienThoai, setSoDienThoai] = useState('');
  const [thoiGianHen, setThoiGianHen] = useState('');
  const [maKTV, setMaKTV] = useState(searchParams.get('ktv') || '');
  const [ghiChu, setGhiChu] = useState('');
  const [dangGui, setDangGui] = useState(false);

  useEffect(() => {
    dichVuService
      .layDichVuCongKhai()
      .then((res) => {
        setNhomDichVu(res.data?.nhomDichVu || []);
        setDichVu(res.data?.dichVu || []);
        setCongThem(res.data?.congThem || []);
        setDsKtv(res.data?.ktv || []);
      })
      .catch((err) => hienThongBao(err.message, 'error'));
  }, [hienThongBao]);

  const dsLoc = useMemo(() => {
    return dichVu.filter((dv) => {
      const khopNhom = !maNhomChon || String(dv.MaNhom) === String(maNhomChon);
      const kw = tuKhoa.trim().toLowerCase();
      const khopTu =
        !kw ||
        dv.TenDV.toLowerCase().includes(kw) ||
        (dv.MoTa || '').toLowerCase().includes(kw);
      return khopNhom && khopTu;
    });
  }, [dichVu, maNhomChon, tuKhoa]);

  const tongTamTinh = useMemo(
    () => gioPhieu.reduce((s, item) => s + Number(item.thanhTien || 0), 0),
    [gioPhieu]
  );

  const xuLyDatLich = async (e) => {
    e.preventDefault();
    if (!gioPhieu.length) {
      hienThongBao('Vui lòng chọn ít nhất 1 liệu trình', 'error');
      return;
    }
    setDangGui(true);
    try {
      const res = await phieuDichVuService.datLichKhachHang({
        tenKhach,
        soDienThoai,
        thoiGianHen: thoiGianHen || undefined,
        maKTV: maKTV || null,
        ghiChu,
        items: gioPhieu,
      });
      hienThongBao(`Đặt lịch thành công! Mã phiếu: ${res.data.maHienThi}`);
      setGioPhieu([]);
      setTenKhach('');
      setSoDienThoai('');
      setGhiChu('');
    } catch (err) {
      hienThongBao(err.message, 'error');
    } finally {
      setDangGui(false);
    }
  };

  return (
    <div className="max-w-[1720px] mx-auto px-6 sm:px-10 lg:px-14 py-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
      <div className="lg:col-span-8 xl:col-span-9 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="text-[11px] uppercase tracking-[0.14em] font-semibold text-auralis-outline">
              Danh sách liệu trình
            </div>
            <h1 className="text-3xl sm:text-4xl font-medium text-auralis-onSurface">
              Bảng giá Dịch vụ & Đặt lịch
            </h1>
            <p className="text-sm text-auralis-muted">
              Chọn liệu trình phù hợp và tùy biến thời lượng, lực tay, tinh dầu theo sở thích.
            </p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-auralis-outline absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={tuKhoa}
              onChange={(e) => setTuKhoa(e.target.value)}
              placeholder="Tìm tên liệu trình..."
              className="w-full pl-11 pr-4 py-2.5 rounded-full border border-auralis-border bg-white text-sm focus:outline-none focus:border-black transition"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setMaNhomChon('')}
            className={`px-4 py-2 rounded-full text-xs font-medium transition ${
              !maNhomChon
                ? 'bg-black text-white'
                : 'bg-auralis-surfaceLow border border-auralis-border text-auralis-muted hover:text-black'
            }`}
          >
            Tất cả dịch vụ
          </button>
          {nhomDichVu.map((n) => (
            <button
              key={n.MaNhom}
              type="button"
              onClick={() => setMaNhomChon(String(n.MaNhom))}
              className={`px-4 py-2 rounded-full text-xs font-medium transition ${
                String(maNhomChon) === String(n.MaNhom)
                  ? 'bg-black text-white'
                  : 'bg-auralis-surfaceLow border border-auralis-border text-auralis-muted hover:text-black'
              }`}
            >
              {n.TenNhom}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
          {dsLoc.map((dv) => (
            <TheDichVu key={dv.MaDV} dichVu={dv} onChon={setDichVuDangChon} />
          ))}
        </div>
      </div>

      <aside className="lg:col-span-4 xl:col-span-3">
        <form
          onSubmit={xuLyDatLich}
          className="bg-white rounded-3xl border border-auralis-border p-6 shadow-luxe sticky top-24 space-y-5"
        >
          <div className="flex items-center justify-between border-b border-auralis-border pb-4">
            <div className="flex items-center gap-2.5">
              <CalendarCheck className="w-5 h-5 text-black" />
              <h2 className="text-lg font-medium text-auralis-onSurface">Phiếu Đặt Lịch</h2>
            </div>
            <span className="px-3 py-1 rounded-full bg-auralis-surfaceContainer text-auralis-onSurface text-xs font-medium">
              {gioPhieu.length} liệu trình
            </span>
          </div>

          {gioPhieu.length === 0 ? (
            <div className="py-10 text-center text-xs text-auralis-muted bg-auralis-surfaceLow rounded-2xl border border-dashed border-auralis-outlineVariant px-4">
              Chưa có liệu trình nào. Hãy bấm <b>Chọn liệu trình</b> bên cạnh để tùy biến.
            </div>
          ) : (
            <div className="space-y-2.5 max-h-56 overflow-y-auto pr-1">
              {gioPhieu.map((item, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-2xl bg-auralis-surfaceLow border border-auralis-border flex items-start justify-between gap-2"
                >
                  <div className="text-xs space-y-1">
                    <div className="font-semibold text-auralis-onSurface">
                      {item.tenDV} × {item.soLuong}
                    </div>
                    <div className="text-auralis-muted">
                      {item.thoiLuong} phút • Lực {NHAN_LUC_TAY[item.lucTay]} • {item.tinhDau}
                    </div>
                    {item.tenCongThemList?.length > 0 && (
                      <div className="text-auralis-onSurface font-medium">
                        + {item.tenCongThemList.join(', ')}
                      </div>
                    )}
                    <div className="font-semibold text-black pt-0.5">
                      {dinhDangTien(item.thanhTien)}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setGioPhieu((prev) => prev.filter((_, i) => i !== idx))}
                    className="text-auralis-outline hover:text-auralis-error p-1 transition"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}

          <div className="space-y-3 pt-3 border-t border-auralis-border">
            <input
              type="text"
              required
              value={tenKhach}
              onChange={(e) => setTenKhach(e.target.value)}
              placeholder="Họ và tên khách hàng *"
              className="w-full px-3.5 py-2.5 rounded-xl border border-auralis-border bg-auralis-surfaceLow text-sm focus:outline-none focus:border-black"
            />
            <input
              type="tel"
              required
              value={soDienThoai}
              onChange={(e) => setSoDienThoai(e.target.value)}
              placeholder="Số điện thoại tích điểm *"
              className="w-full px-3.5 py-2.5 rounded-xl border border-auralis-border bg-auralis-surfaceLow text-sm focus:outline-none focus:border-black"
            />
            <input
              type="datetime-local"
              value={thoiGianHen}
              onChange={(e) => setThoiGianHen(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-auralis-border bg-auralis-surfaceLow text-sm focus:outline-none focus:border-black"
            />
            <select
              value={maKTV}
              onChange={(e) => setMaKTV(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-auralis-border bg-auralis-surfaceLow text-sm focus:outline-none focus:border-black"
            >
              <option value="">-- Để Spa sắp xếp Kỹ thuật viên --</option>
              {dsKtv.map((k) => (
                <option key={k.MaNV} value={k.MaNV}>
                  {k.HoTen} ({k.ChuyenMon})
                </option>
              ))}
            </select>
            <input
              type="text"
              value={ghiChu}
              onChange={(e) => setGhiChu(e.target.value)}
              placeholder="Ghi chú thêm (nếu có)"
              className="w-full px-3.5 py-2.5 rounded-xl border border-auralis-border bg-auralis-surfaceLow text-sm focus:outline-none focus:border-black"
            />
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-auralis-border">
            <span className="text-sm text-auralis-muted">Tạm tính</span>
            <span className="text-xl font-semibold text-black">{dinhDangTien(tongTamTinh)}</span>
          </div>

          <button
            type="submit"
            disabled={dangGui}
            className="w-full py-3.5 rounded-full bg-black hover:bg-auralis-primaryContainer text-white text-sm font-medium transition disabled:opacity-60"
          >
            {dangGui ? 'Đang gửi lịch hẹn...' : 'Xác nhận Đặt lịch hẹn'}
          </button>
        </form>
      </aside>

      {dichVuDangChon && (
        <ModalTuyBienDichVu
          dichVu={dichVuDangChon}
          dsCongThem={congThem}
          onDong={() => setDichVuDangChon(null)}
          onXacNhan={(item) => {
            setGioPhieu((prev) => [...prev, item]);
            setDichVuDangChon(null);
            hienThongBao(`Đã thêm "${item.tenDV}" vào phiếu đặt lịch`);
          }}
        />
      )}
    </div>
  );
}
