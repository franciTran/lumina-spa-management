import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Calculator, Check, Gift, Sparkles } from 'lucide-react';
import { dinhDangTien } from '../01. Hinh_anh_tai_nguyen/dinhDang';

const HANG_THE = [
  {
    ten: 'Thành viên',
    dieuKien: 'Tự động kích hoạt ngay lần đầu đặt lịch',
    quyenLoi: [
      'Tích lũy 20.000đ = 1 điểm qua số điện thoại',
      '1 điểm quy đổi giảm trực tiếp 1.000đ tại quầy',
      'Miễn phí trà thảo mộc & chọn tinh dầu theo sở thích',
    ],
    noiBat: false,
  },
  {
    ten: 'Hạng Bạc',
    dieuKien: 'Tích lũy từ 60 điểm trở lên',
    quyenLoi: [
      'Toàn bộ đặc quyền Thành viên',
      'Tặng 01 dịch vụ cộng thêm (Add-on) mỗi tháng',
      'Ưu tiên giữ phòng yên tĩnh vào cuối tuần',
    ],
    noiBat: true,
  },
  {
    ten: 'Hạng Vàng VIP',
    dieuKien: 'Tích lũy từ 150 điểm trở lên',
    quyenLoi: [
      'Toàn bộ đặc quyền Hạng Bạc',
      'Nâng cấp miễn phí lên Phòng VIP Đôi khi còn trống',
      'Quà tặng liệu trình đặc biệt vào tháng sinh nhật',
    ],
    noiBat: false,
  },
];

export default function TrangHoiVien() {
  const [chiTieu, setChiTieu] = useState(500000);
  const diemNhanDuoc = Math.floor(chiTieu / 20000);
  const tienGiamLanSau = diemNhanDuoc * 1000;

  return (
    <div className="pb-20">
      {/* Light Editorial Hero + Interactive Points Calculator */}
      <section className="max-w-[1720px] mx-auto px-6 sm:px-10 lg:px-14 pt-14 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-auralis-surfaceLow border border-auralis-border text-xs font-medium text-auralis-muted">
              <Gift className="w-3.5 h-3.5 text-black" />
              <span>Lumina Membership • Không cần thẻ cứng</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-[60px] font-semibold leading-[1.06] tracking-[-0.025em] text-auralis-onSurface">
              Tích điểm tự động chỉ bằng số điện thoại.
            </h1>
            <p className="text-base sm:text-lg text-auralis-muted leading-relaxed max-w-xl">
              Mỗi 20.000đ chi tiêu tại Lumina Spa tự động quy đổi thành 1 điểm thưởng và trừ trực tiếp vào hóa đơn lần sau (1 điểm = 1.000đ).
            </p>
            <div className="pt-2">
              <Link
                to="/dich-vu"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-black hover:bg-auralis-primaryContainer text-white text-sm font-medium transition"
              >
                <span>Đặt lịch & Tích điểm ngay</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-[28px] bg-white border border-auralis-border p-7 sm:p-8 shadow-luxe space-y-6 overflow-hidden">
              <div className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full orb-lavender blur-2xl" />
              <div className="relative z-10 flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-auralis-surfaceContainer flex items-center justify-center">
                  <Calculator className="w-4 h-4 text-black" />
                </div>
                <div>
                  <div className="text-sm font-medium text-auralis-onSurface">
                    Tính thử điểm thưởng
                  </div>
                  <div className="text-xs text-auralis-outline">Kéo thanh chi tiêu bên dưới</div>
                </div>
              </div>

              <div className="relative z-10 space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-auralis-muted">Mức chi tiêu dự kiến</span>
                  <span className="font-semibold text-black">{dinhDangTien(chiTieu)}</span>
                </div>
                <input
                  type="range"
                  min={200000}
                  max={3000000}
                  step={50000}
                  value={chiTieu}
                  onChange={(e) => setChiTieu(Number(e.target.value))}
                  className="w-full accent-black cursor-pointer"
                />
              </div>

              <div className="relative z-10 grid grid-cols-2 gap-3 pt-2">
                <div className="p-4 rounded-2xl bg-auralis-surfaceLow border border-auralis-border">
                  <div className="text-xs text-auralis-outline">Điểm tích được</div>
                  <div className="text-2xl font-semibold text-black mt-1">+{diemNhanDuoc} điểm</div>
                </div>
                <div className="p-4 rounded-2xl bg-auralis-surfaceLow border border-auralis-border">
                  <div className="text-xs text-auralis-outline">Giảm lần tiếp theo</div>
                  <div className="text-2xl font-semibold text-black mt-1">
                    {dinhDangTien(tienGiamLanSau)}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3 Tiers */}
      <section className="max-w-[1720px] mx-auto px-6 sm:px-10 lg:px-14 pt-8 space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-t border-auralis-border pt-12">
          <div className="space-y-2">
            <div className="text-[11px] uppercase tracking-[0.14em] font-semibold text-auralis-outline">
              Ba cấp độ đồng hành
            </div>
            <h2 className="text-3xl sm:text-[40px] font-medium text-auralis-onSurface">
              Đặc quyền theo hạng hội viên
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {HANG_THE.map((h) => (
            <div
              key={h.ten}
              className={`rounded-3xl p-8 flex flex-col justify-between gap-8 ${
                h.noiBat
                  ? 'bg-white border-2 border-black shadow-luxe relative'
                  : 'bg-white border border-auralis-border shadow-card'
              }`}
            >
              {h.noiBat && (
                <span className="absolute -top-3 left-8 px-3.5 py-1 rounded-full bg-black text-white text-[10px] uppercase tracking-wider font-semibold">
                  Phổ biến nhất
                </span>
              )}
              <div className="space-y-4">
                <div className="inline-flex items-center gap-1.5 text-xs font-medium text-auralis-outline">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{h.dieuKien}</span>
                </div>
                <h3 className="text-2xl font-medium text-auralis-onSurface">{h.ten}</h3>
                <ul className="space-y-3 pt-4 border-t border-auralis-border">
                  {h.quyenLoi.map((q) => (
                    <li key={q} className="flex items-start gap-2.5 text-sm text-auralis-muted">
                      <span className="w-5 h-5 rounded-full bg-auralis-surfaceContainer flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-black" />
                      </span>
                      <span>{q}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                to="/dich-vu"
                className={`w-full py-3 rounded-full text-center text-sm font-medium transition ${
                  h.noiBat
                    ? 'bg-black text-white hover:bg-auralis-primaryContainer'
                    : 'bg-auralis-surfaceContainer text-auralis-onSurface hover:bg-black hover:text-white'
                }`}
              >
                Đặt lịch trải nghiệm
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
