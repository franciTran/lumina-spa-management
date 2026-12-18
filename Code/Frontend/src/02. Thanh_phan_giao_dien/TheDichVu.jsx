import { Clock, Plus } from 'lucide-react';
import { dinhDangTien } from '../01. Hinh_anh_tai_nguyen/dinhDang';

const BO_ANH_THEO_DICH_VU = [
  { kw: ['oxyjet'], anh: '/images/oxyjet-serum.jpg' },
  { kw: ['vitamin', 'phục hồi'], anh: '/images/vitamin-c-glow.jpg' },
  { kw: ['mụn', 'thanh lọc', 'da'], anh: '/images/facial-therapy.jpg' },
  { kw: ['đá nóng'], anh: '/images/hot-stone-massage.jpg' },
  { kw: ['cổ vai', 'vai gáy'], anh: '/images/neck-shoulder-spa.jpg' },
  { kw: ['thụy điển', 'thư giãn'], anh: '/images/swedish-massage.jpg' },
  { kw: ['tinh dầu'], anh: '/images/aromatherapy-oil.jpg' },
  { kw: ['gội', 'dưỡng sinh'], anh: '/images/herbal-hair-spa.jpg' },
  { kw: ['yến mạch', 'xông hơi', 'ủ dưỡng'], anh: '/images/oatmeal-wrap.jpg' },
  { kw: ['tẩy', 'muối'], anh: '/images/body-scrub-ritual.jpg' },
];

const ANH_MAC_DINH_THEO_NHOM = {
  1: '/images/facial-therapy.jpg',
  2: '/images/hot-stone-massage.jpg',
  3: '/images/herbal-hair-spa.jpg',
  4: '/images/body-scrub-ritual.jpg',
};

function chonAnhDichVu(dichVu) {
  if (dichVu.HinhAnh && dichVu.HinhAnh.startsWith('/')) {
    return dichVu.HinhAnh;
  }
  const ten = (dichVu.TenDV || '').toLowerCase();
  const khop = BO_ANH_THEO_DICH_VU.find((item) => item.kw.some((k) => ten.includes(k)));
  if (khop) return khop.anh;
  return ANH_MAC_DINH_THEO_NHOM[dichVu.MaNhom] || '/images/oxyjet-serum.jpg';
}

export default function TheDichVu({ dichVu, onChon }) {
  const anhHienThi = chonAnhDichVu(dichVu);

  return (
    <div className="group bg-white rounded-3xl border border-auralis-border overflow-hidden shadow-card hover:border-black/30 transition duration-300 flex flex-col">
      <div className="relative h-52 overflow-hidden bg-auralis-surfaceLow">
        <img
          src={anhHienThi}
          alt={dichVu.TenDV}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
        />
        {dichVu.LaNoiBat ? (
          <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-medium bg-black/85 text-white backdrop-blur-md">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            Nổi bật
          </span>
        ) : null}
        <span className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-medium glass-panel text-auralis-onSurface border border-white/60">
          <Clock className="w-3 h-3" /> {dichVu.ThoiLuongMacDinh} phút
        </span>
      </div>

      <div className="p-6 flex-1 flex flex-col">
        <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-auralis-outline mb-1.5">
          {dichVu.TenNhom}
        </div>
        <h3 className="text-lg font-medium text-auralis-onSurface line-clamp-1">
          {dichVu.TenDV}
        </h3>
        <p className="text-xs text-auralis-muted mt-2 leading-relaxed line-clamp-2 flex-1">
          {dichVu.MoTa}
        </p>

        <div className="mt-5 pt-4 border-t border-auralis-border flex items-center justify-between gap-3">
          <div>
            <div className="text-[11px] text-auralis-outline">Giá chỉ từ</div>
            <div className="text-lg font-semibold text-black">
              {dinhDangTien(dichVu.DonGia)}
            </div>
          </div>
          <button
            type="button"
            onClick={() => onChon(dichVu)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-black hover:bg-auralis-primaryContainer text-white text-xs font-medium transition"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Chọn liệu trình</span>
          </button>
        </div>
      </div>
    </div>
  );
}
