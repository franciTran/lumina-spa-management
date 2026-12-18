import { useMemo, useState } from 'react';
import { X, Check } from 'lucide-react';
import { dinhDangTien } from '../01. Hinh_anh_tai_nguyen/dinhDang';

const DS_TINH_DAU = ['Oải hương', 'Sả chanh', 'Hoa nhài', 'Bưởi non', 'Tràm trà'];
const DS_LUC_TAY = [
  { ma: 'Nhe', nhan: 'Nhẹ nhàng' },
  { ma: 'Vua', nhan: 'Vừa phải' },
  { ma: 'Manh', nhan: 'Chuyên sâu' },
];

export default function ModalTuyBienDichVu({ dichVu, dsCongThem = [], onDong, onXacNhan }) {
  const [thoiLuong, setThoiLuong] = useState(dichVu.ThoiLuongMacDinh || 45);
  const [lucTay, setLucTay] = useState('Vua');
  const [tinhDau, setTinhDau] = useState('Oải hương');
  const [congThemChon, setCongThemChon] = useState([]);
  const [soLuong, setSoLuong] = useState(1);
  const [ghiChuDichVu, setGhiChuDichVu] = useState('');

  const luaChonThoiLuong = useMemo(() => {
    const goc = dichVu.ThoiLuongMacDinh || 45;
    return [45, 60, 90].filter((tl) => tl >= goc);
  }, [dichVu]);

  const donGiaThoiLuong = useMemo(() => {
    let gia = Number(dichVu.DonGia || 0);
    if (dichVu.ThoiLuongMacDinh === 45) {
      if (thoiLuong === 60) gia += Number(dichVu.PhuThu60Phut || 0);
      if (thoiLuong === 90) gia += Number(dichVu.PhuThu90Phut || 0);
    } else if (dichVu.ThoiLuongMacDinh === 60 && thoiLuong === 90) {
      gia += Number(dichVu.PhuThu90Phut || 0);
    }
    return gia;
  }, [dichVu, thoiLuong]);

  const tongCongThem = useMemo(
    () =>
      congThemChon.reduce((sum, id) => {
        const found = dsCongThem.find((x) => x.MaCongThem === id);
        return sum + Number(found?.GiaCongThem || 0);
      }, 0),
    [congThemChon, dsCongThem]
  );

  const thanhTien = (donGiaThoiLuong + tongCongThem) * soLuong;

  const toggleCongThem = (id) => {
    setCongThemChon((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const xacNhan = () => {
    onXacNhan({
      maDV: dichVu.MaDV,
      tenDV: dichVu.TenDV,
      thoiLuong,
      lucTay,
      tinhDau,
      soLuong,
      dsCongThem: congThemChon,
      tenCongThemList: dsCongThem
        .filter((x) => congThemChon.includes(x.MaCongThem))
        .map((x) => x.TenCongThem),
      donGia: donGiaThoiLuong,
      thanhTien,
      ghiChuDichVu,
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/35 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-white rounded-[28px] max-w-lg w-full overflow-hidden shadow-luxe border border-auralis-border">
        <div className="p-6 border-b border-auralis-border bg-auralis-surfaceLow flex items-start justify-between gap-4">
          <div>
            <div className="text-[11px] uppercase tracking-[0.12em] font-semibold text-auralis-outline">
              Tùy biến liệu trình
            </div>
            <h3 className="text-xl font-medium text-auralis-onSurface mt-1">{dichVu.TenDV}</h3>
          </div>
          <button
            type="button"
            onClick={onDong}
            className="w-8 h-8 rounded-full bg-white border border-auralis-border flex items-center justify-center text-auralis-muted hover:text-black transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-5 max-h-[68vh] overflow-y-auto">
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-auralis-outline mb-2.5">
              Gói thời lượng
            </label>
            <div className="grid grid-cols-3 gap-2">
              {luaChonThoiLuong.map((tl) => (
                <button
                  key={tl}
                  type="button"
                  onClick={() => setThoiLuong(tl)}
                  className={`py-2.5 px-3 rounded-full border text-xs font-medium transition ${
                    thoiLuong === tl
                      ? 'bg-black text-white border-black'
                      : 'bg-auralis-surfaceLow border-auralis-border text-auralis-onSurface hover:border-black/40'
                  }`}
                >
                  {tl} phút
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-auralis-outline mb-2">
                Lực tay kỹ thuật viên
              </label>
              <div className="flex flex-col gap-1.5">
                {DS_LUC_TAY.map((lt) => (
                  <button
                    key={lt.ma}
                    type="button"
                    onClick={() => setLucTay(lt.ma)}
                    className={`py-2 px-3.5 rounded-xl border text-xs font-medium text-left transition ${
                      lucTay === lt.ma
                        ? 'bg-black text-white border-black'
                        : 'bg-auralis-surfaceLow border-auralis-border text-auralis-onSurface'
                    }`}
                  >
                    {lt.nhan}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-auralis-outline mb-2">
                Hương tinh dầu
              </label>
              <select
                value={tinhDau}
                onChange={(e) => setTinhDau(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-auralis-border bg-auralis-surfaceLow text-sm focus:outline-none focus:border-black"
              >
                {DS_TINH_DAU.map((td) => (
                  <option key={td} value={td}>
                    {td}
                  </option>
                ))}
              </select>

              <label className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-auralis-outline mt-3.5 mb-2">
                Số khách / Suất
              </label>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setSoLuong((s) => Math.max(1, s - 1))}
                  className="w-9 h-9 rounded-full border border-auralis-border bg-auralis-surfaceLow font-medium hover:border-black transition"
                >
                  -
                </button>
                <span className="font-semibold text-sm w-6 text-center">{soLuong}</span>
                <button
                  type="button"
                  onClick={() => setSoLuong((s) => s + 1)}
                  className="w-9 h-9 rounded-full border border-auralis-border bg-auralis-surfaceLow font-medium hover:border-black transition"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-auralis-outline mb-2">
              Dịch vụ cộng thêm (Add-on)
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {dsCongThem.map((ct) => {
                const daChon = congThemChon.includes(ct.MaCongThem);
                return (
                  <button
                    key={ct.MaCongThem}
                    type="button"
                    onClick={() => toggleCongThem(ct.MaCongThem)}
                    className={`flex items-center justify-between p-3 rounded-xl border text-xs transition ${
                      daChon
                        ? 'bg-auralis-surfaceContainer border-black text-black font-medium'
                        : 'bg-white border-auralis-border text-auralis-muted hover:border-black/40'
                    }`}
                  >
                    <span className="flex items-center gap-2 text-left">
                      <span
                        className={`w-4 h-4 rounded-full flex items-center justify-center border ${
                          daChon ? 'bg-black border-black text-white' : 'border-auralis-outlineVariant'
                        }`}
                      >
                        {daChon && <Check className="w-2.5 h-2.5" />}
                      </span>
                      {ct.TenCongThem}
                    </span>
                    <span className="text-black font-semibold ml-2">
                      +{dinhDangTien(ct.GiaCongThem)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-[0.08em] text-auralis-outline mb-1.5">
              Lưu ý tình trạng da / cơ thể
            </label>
            <input
              type="text"
              value={ghiChuDichVu}
              onChange={(e) => setGhiChuDichVu(e.target.value)}
              placeholder="VD: Tập trung vùng vai gáy, tránh tinh dầu nóng..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-auralis-border bg-auralis-surfaceLow text-sm focus:outline-none focus:border-black"
            />
          </div>
        </div>

        <div className="p-6 border-t border-auralis-border bg-auralis-surfaceLow flex items-center justify-between gap-4">
          <div>
            <div className="text-xs text-auralis-outline">Tổng cộng</div>
            <div className="text-xl font-semibold text-black">{dinhDangTien(thanhTien)}</div>
          </div>
          <button
            type="button"
            onClick={xacNhan}
            className="px-6 py-3 rounded-full bg-black hover:bg-auralis-primaryContainer text-white text-sm font-medium transition"
          >
            Thêm vào phiếu
          </button>
        </div>
      </div>
    </div>
  );
}
