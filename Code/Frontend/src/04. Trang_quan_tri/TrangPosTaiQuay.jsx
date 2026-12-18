import { useEffect, useMemo, useState } from 'react';
import { Plus, Search, Trash2, CreditCard, Banknote, Smartphone, Printer, X } from 'lucide-react';
import { dichVuService } from '../05. Goi_API/dichVuService';
import { phieuDichVuService } from '../05. Goi_API/phieuDichVuService';
import { quanTriService } from '../05. Goi_API/quanTriService';
import { dinhDangTien, NHAN_HANG_THE, NHAN_LUC_TAY } from '../01. Hinh_anh_tai_nguyen/dinhDang';
import { useToast } from '../06. Trang_thai_chung/ToastContext';
import ModalTuyBienDichVu from '../02. Thanh_phan_giao_dien/ModalTuyBienDichVu';

const ANH_POS_MAC_DINH = {
  1: '/images/oxyjet-serum.jpg',
  2: '/images/hot-stone-massage.jpg',
  3: '/images/herbal-hair-spa.jpg',
  4: '/images/body-scrub-ritual.jpg',
};

export default function TrangPosTaiQuay() {
  const { hienThongBao } = useToast();
  const [nhomDichVu, setNhomDichVu] = useState([]);
  const [dichVu, setDichVu] = useState([]);
  const [congThem, setCongThem] = useState([]);
  const [dsPhong, setDsPhong] = useState([]);
  const [dsKtv, setDsKtv] = useState([]);

  const [maNhom, setMaNhom] = useState('');
  const [tuKhoa, setTuKhoa] = useState('');
  const [dichVuChon, setDichVuChon] = useState(null);
  const [gioHang, setGioHang] = useState([]);

  const [maPhong, setMaPhong] = useState('');
  const [maKTV, setMaKTV] = useState('');
  const [soDienThoai, setSoDienThoai] = useState('');
  const [tenKhach, setTenKhach] = useState('');
  const [khachTimThay, setKhachTimThay] = useState(null);
  const [dungDiem, setDungDiem] = useState(false);
  const [phuongThuc, setPhuongThuc] = useState('TienMat');
  const [ghiChu, setGhiChu] = useState('');
  const [dangThanhToan, setDangThanhToan] = useState(false);
  const [hoaDonVuaTao, setHoaDonVuaTao] = useState(null);

  const taiDuLieu = () => {
    dichVuService
      .layDichVuCongKhai()
      .then((res) => {
        setNhomDichVu(res.data?.nhomDichVu || []);
        setDichVu(res.data?.dichVu || []);
        setCongThem(res.data?.congThem || []);
        setDsPhong(res.data?.phong || []);
        setDsKtv(res.data?.ktv || []);
      })
      .catch((err) => hienThongBao(err.message, 'error'));
  };

  useEffect(() => {
    taiDuLieu();
  }, []);

  useEffect(() => {
    const sdt = soDienThoai.trim();
    if (sdt.length < 9) {
      setKhachTimThay(null);
      setDungDiem(false);
      return;
    }
    const timer = setTimeout(() => {
      quanTriService
        .traCuuKhachTheoSdt(sdt)
        .then((res) => {
          setKhachTimThay(res.data);
          if (res.data?.HoTen) setTenKhach(res.data.HoTen);
        })
        .catch(() => setKhachTimThay(null));
    }, 350);
    return () => clearTimeout(timer);
  }, [soDienThoai]);

  const dsLoc = useMemo(() => {
    return dichVu.filter((dv) => {
      const okNhom = !maNhom || String(dv.MaNhom) === String(maNhom);
      const okTu = !tuKhoa.trim() || dv.TenDV.toLowerCase().includes(tuKhoa.trim().toLowerCase());
      return okNhom && okTu;
    });
  }, [dichVu, maNhom, tuKhoa]);

  const tamTinh = useMemo(
    () => gioHang.reduce((sum, item) => sum + Number(item.thanhTien || 0), 0),
    [gioHang]
  );

  const diemCoTheDung = useMemo(() => {
    if (!dungDiem || !khachTimThay) return 0;
    return Math.min(khachTimThay.DiemTichLuy || 0, Math.floor(tamTinh / 1000));
  }, [dungDiem, khachTimThay, tamTinh]);

  const tongThanhToan = Math.max(0, tamTinh - diemCoTheDung * 1000);

  const xuLyThuTien = async () => {
    if (!gioHang.length) {
      hienThongBao('Vui lòng chọn ít nhất 1 liệu trình', 'error');
      return;
    }
    setDangThanhToan(true);
    try {
      const res = await phieuDichVuService.taoPhieuTaiQuay({
        soDienThoai,
        tenKhach,
        maKTV: maKTV || null,
        maPhong: maPhong || null,
        diemSuDung: diemCoTheDung,
        phuongThucThanhToan: phuongThuc,
        ghiChu,
        items: gioHang,
      });
      hienThongBao(`Tạo phiếu ${res.data.maHienThi} & Thu tiền thành công!`);
      setHoaDonVuaTao({
        maHienThi: res.data.maHienThi,
        tenKhach: tenKhach || 'Khách lẻ',
        soDienThoai,
        items: gioHang,
        tamTinh,
        diemGiam: diemCoTheDung,
        tongThanhToan,
        phuongThuc,
        thoiGian: new Date().toLocaleString('vi-VN'),
      });
      setGioHang([]);
      setSoDienThoai('');
      setTenKhach('');
      setKhachTimThay(null);
      setDungDiem(false);
      setGhiChu('');
      taiDuLieu();
    } catch (err) {
      hienThongBao(err.message, 'error');
    } finally {
      setDangThanhToan(false);
    }
  };

  return (
    <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8">
      <div className="lg:col-span-7 xl:col-span-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="text-[11px] uppercase tracking-[0.14em] font-semibold text-auralis-outline">
              Quầy lễ tân & thu ngân
            </div>
            <h1 className="text-3xl font-medium text-auralis-onSurface mt-1">
              Tạo phiếu Dịch vụ tại quầy (POS)
            </h1>
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-auralis-outline absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={tuKhoa}
              onChange={(e) => setTuKhoa(e.target.value)}
              placeholder="Tìm tên dịch vụ..."
              className="w-full pl-11 pr-4 py-2.5 rounded-full border border-auralis-border bg-white text-sm focus:outline-none focus:border-black"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setMaNhom('')}
            className={`px-4 py-2 rounded-full text-xs font-medium transition ${
              !maNhom ? 'bg-black text-white' : 'bg-white border border-auralis-border text-auralis-muted hover:text-black'
            }`}
          >
            Tất cả
          </button>
          {nhomDichVu.map((n) => (
            <button
              key={n.MaNhom}
              type="button"
              onClick={() => setMaNhom(String(n.MaNhom))}
              className={`px-4 py-2 rounded-full text-xs font-medium transition ${
                String(maNhom) === String(n.MaNhom)
                  ? 'bg-black text-white'
                  : 'bg-white border border-auralis-border text-auralis-muted hover:text-black'
              }`}
            >
              {n.TenNhom}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {dsLoc.map((dv) => {
            const imgSrc =
              dv.HinhAnh && dv.HinhAnh.startsWith('/')
                ? dv.HinhAnh
                : ANH_POS_MAC_DINH[dv.MaNhom] || '/images/facial-therapy.jpg';
            return (
              <div
                key={dv.MaDV}
                onClick={() => setDichVuChon(dv)}
                className="group bg-white rounded-3xl border border-auralis-border p-4 shadow-card hover:border-black cursor-pointer transition flex flex-col"
              >
                <div className="h-32 w-full rounded-2xl overflow-hidden bg-auralis-surfaceLow mb-3">
                  <img
                    src={imgSrc}
                    alt={dv.TenDV}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                </div>
                <div className="text-sm font-medium text-auralis-onSurface line-clamp-1">
                  {dv.TenDV}
                </div>
                <div className="text-xs text-auralis-outline mt-0.5">{dv.ThoiLuongMacDinh} phút</div>
                <div className="mt-auto pt-3 flex items-center justify-between">
                  <span className="text-base font-semibold text-black">{dinhDangTien(dv.DonGia)}</span>
                  <span className="w-8 h-8 rounded-full bg-auralis-surfaceLow group-hover:bg-black group-hover:text-white text-black flex items-center justify-center transition">
                    <Plus className="w-4 h-4" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="lg:col-span-5 xl:col-span-4">
        <div className="bg-white rounded-3xl border border-auralis-border p-6 shadow-luxe space-y-5 sticky top-6">
          <div className="flex items-center justify-between border-b border-auralis-border pb-4">
            <h2 className="text-lg font-medium text-auralis-onSurface">Phiếu dịch vụ POS</h2>
            <span className="text-xs font-medium px-3 py-1 rounded-full bg-auralis-surfaceContainer text-black">
              {gioHang.length} liệu trình
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] uppercase tracking-wider font-semibold text-auralis-outline mb-1">
                Phòng / Giường
              </label>
              <select
                value={maPhong}
                onChange={(e) => setMaPhong(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-auralis-border bg-auralis-surfaceLow text-xs focus:outline-none focus:border-black"
              >
                <option value="">-- Chọn phòng --</option>
                {dsPhong.map((p) => (
                  <option key={p.MaPhong} value={p.MaPhong}>
                    {p.TenPhong} ({p.TrangThaiPhong === 'DangPhucVu' ? 'Đang bận' : 'Sẵn sàng'})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[11px] uppercase tracking-wider font-semibold text-auralis-outline mb-1">
                Kỹ thuật viên
              </label>
              <select
                value={maKTV}
                onChange={(e) => setMaKTV(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-auralis-border bg-auralis-surfaceLow text-xs focus:outline-none focus:border-black"
              >
                <option value="">-- Chọn KTV --</option>
                {dsKtv.map((k) => (
                  <option key={k.MaNV} value={k.MaNV}>
                    {k.HoTen}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-auralis-surfaceLow border border-auralis-border space-y-2.5">
            <label className="block text-[11px] font-semibold text-auralis-outline">
              SĐT Hội viên tích điểm (thử: 0912345678)
            </label>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="tel"
                value={soDienThoai}
                onChange={(e) => setSoDienThoai(e.target.value)}
                placeholder="Nhập SĐT..."
                className="px-3 py-2 rounded-xl border border-auralis-border bg-white text-xs focus:outline-none focus:border-black"
              />
              <input
                type="text"
                value={tenKhach}
                onChange={(e) => setTenKhach(e.target.value)}
                placeholder="Tên khách..."
                className="px-3 py-2 rounded-xl border border-auralis-border bg-white text-xs focus:outline-none focus:border-black"
              />
            </div>

            {khachTimThay && (
              <div className="flex items-center justify-between text-xs pt-1">
                <span className="font-medium text-black">
                  {khachTimThay.HoTen} ({khachTimThay.DiemTichLuy}đ •{' '}
                  {NHAN_HANG_THE[khachTimThay.HangThe]})
                </span>
                {khachTimThay.DiemTichLuy > 0 && (
                  <label className="inline-flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={dungDiem}
                      onChange={(e) => setDungDiem(e.target.checked)}
                    />
                    <span>Trừ {diemCoTheDung || khachTimThay.DiemTichLuy}đ</span>
                  </label>
                )}
              </div>
            )}
          </div>

          <div className="space-y-2 max-h-48 overflow-y-auto">
            {gioHang.map((item, i) => (
              <div
                key={i}
                className="p-3 rounded-2xl bg-auralis-surfaceLow border border-auralis-border flex items-start justify-between gap-2 text-xs"
              >
                <div>
                  <div className="font-medium text-auralis-onSurface">
                    {item.tenDV} × {item.soLuong}
                  </div>
                  <div className="text-auralis-outline">
                    {item.thoiLuong}p • {NHAN_LUC_TAY[item.lucTay]} • {item.tinhDau}
                  </div>
                  <div className="font-semibold text-black mt-0.5">{dinhDangTien(item.thanhTien)}</div>
                </div>
                <button
                  type="button"
                  onClick={() => setGioHang((prev) => prev.filter((_, idx) => idx !== i))}
                  className="text-auralis-outline hover:text-rose-600 p-1"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          <input
            type="text"
            value={ghiChu}
            onChange={(e) => setGhiChu(e.target.value)}
            placeholder="Ghi chú cho kỹ thuật viên..."
            className="w-full px-3.5 py-2.5 rounded-xl border border-auralis-border bg-auralis-surfaceLow text-xs focus:outline-none focus:border-black"
          />

          <div className="grid grid-cols-3 gap-2">
            {[
              { id: 'TienMat', label: 'Tiền mặt', icon: Banknote },
              { id: 'ChuyenKhoan', label: 'Chuyển khoản', icon: Smartphone },
              { id: 'The', label: 'Quẹt thẻ', icon: CreditCard },
            ].map((pt) => {
              const Icon = pt.icon;
              return (
                <button
                  key={pt.id}
                  type="button"
                  onClick={() => setPhuongThuc(pt.id)}
                  className={`py-2.5 px-2 rounded-full border text-xs font-medium flex items-center justify-center gap-1.5 transition ${
                    phuongThuc === pt.id
                      ? 'bg-black text-white border-black'
                      : 'bg-white border-auralis-border text-auralis-muted hover:border-black'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{pt.label}</span>
                </button>
              );
            })}
          </div>

          <div className="pt-3 border-t border-auralis-border space-y-1.5">
            <div className="flex justify-between text-xs text-auralis-muted">
              <span>Tạm tính</span>
              <span>{dinhDangTien(tamTinh)}</span>
            </div>
            {diemCoTheDung > 0 && (
              <div className="flex justify-between text-xs text-emerald-700">
                <span>Giảm trừ điểm ({diemCoTheDung} điểm)</span>
                <span>-{dinhDangTien(diemCoTheDung * 1000)}</span>
              </div>
            )}
            <div className="flex justify-between items-center pt-1">
              <span className="text-sm font-medium text-auralis-onSurface">Khách cần thanh toán</span>
              <span className="text-xl font-semibold text-black">
                {dinhDangTien(tongThanhToan)}
              </span>
            </div>
          </div>

          <button
            type="button"
            disabled={dangThanhToan}
            onClick={xuLyThuTien}
            className="w-full py-3.5 rounded-full bg-black hover:bg-auralis-primaryContainer text-white text-sm font-medium transition"
          >
            {dangThanhToan ? 'Đang xử lý...' : 'Thu tiền & Điều phối phòng'}
          </button>
        </div>
      </div>

      {dichVuChon && (
        <ModalTuyBienDichVu
          dichVu={dichVuChon}
          dsCongThem={congThem}
          onDong={() => setDichVuChon(null)}
          onXacNhan={(item) => {
            setGioHang((prev) => [...prev, item]);
            setDichVuChon(null);
          }}
        />
      )}

      {hoaDonVuaTao && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white rounded-[28px] max-w-md w-full border border-auralis-border p-7 shadow-luxe space-y-5">
            <div className="flex items-start justify-between">
              <div>
                <div className="text-[11px] uppercase tracking-wider text-auralis-outline font-semibold">
                  Hóa đơn thanh toán POS
                </div>
                <h3 className="text-xl font-semibold text-black mt-0.5">{hoaDonVuaTao.maHienThi}</h3>
                <div className="text-xs text-auralis-outline mt-0.5">{hoaDonVuaTao.thoiGian}</div>
              </div>
              <button
                type="button"
                onClick={() => setHoaDonVuaTao(null)}
                className="w-8 h-8 rounded-full bg-auralis-surfaceLow flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="text-xs space-y-1 p-3.5 rounded-2xl bg-auralis-surfaceLow border border-auralis-border">
              <div>Khách hàng: <b>{hoaDonVuaTao.tenKhach}</b></div>
              {hoaDonVuaTao.soDienThoai && <div>SĐT: {hoaDonVuaTao.soDienThoai}</div>}
              <div>Thanh toán: <b>{hoaDonVuaTao.phuongThuc}</b></div>
            </div>

            <div className="space-y-2 border-y border-auralis-border py-3 text-xs">
              {hoaDonVuaTao.items.map((it, idx) => (
                <div key={idx} className="flex justify-between gap-2">
                  <span>{it.tenDV} × {it.soLuong} ({it.thoiLuong}p)</span>
                  <span className="font-semibold">{dinhDangTien(it.thanhTien)}</span>
                </div>
              ))}
            </div>

            <div className="space-y-1 text-sm">
              {hoaDonVuaTao.diemGiam > 0 && (
                <div className="flex justify-between text-xs text-emerald-700">
                  <span>Giảm trừ điểm</span>
                  <span>-{dinhDangTien(hoaDonVuaTao.diemGiam * 1000)}</span>
                </div>
              )}
              <div className="flex justify-between items-center font-semibold text-base text-black">
                <span>Tổng đã thu</span>
                <span>{dinhDangTien(hoaDonVuaTao.tongThanhToan)}</span>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="flex-1 py-2.5 rounded-full bg-black text-white text-xs font-medium inline-flex items-center justify-center gap-1.5"
              >
                <Printer className="w-3.5 h-3.5" /> In hóa đơn
              </button>
              <button
                type="button"
                onClick={() => setHoaDonVuaTao(null)}
                className="px-5 py-2.5 rounded-full bg-auralis-surfaceContainer text-xs font-medium"
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
