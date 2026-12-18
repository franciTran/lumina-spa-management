import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ArrowRight, ArrowUpRight, Check, Star } from 'lucide-react';
import { dichVuService } from '../05. Goi_API/dichVuService';
import { phieuDichVuService } from '../05. Goi_API/phieuDichVuService';
import { dinhDangTien } from '../01. Hinh_anh_tai_nguyen/dinhDang';
import { laySlugTuNhom } from './TrangNhomLieuTrinh';

gsap.registerPlugin(useGSAP);

const SHOWCASE_TABS = [
  {
    id: 'sanctuary',
    nhan: 'Không gian Tĩnh lặng',
    tieuDe: 'Kiến trúc ánh sáng tự nhiên & phòng trị liệu riêng tư',
    moTa: 'Thiết kế tối giản với vật liệu đá tự nhiên, gỗ sồi và hương tinh dầu khuếch tán nhẹ nhàng giúp bạn tách biệt khỏi nhịp sống ồn ào.',
    anh: '/images/hero-spa.jpg',
    thongSo: ['Phòng đơn & Đôi VIP', 'Âm thanh trị liệu 432Hz', 'Trà thảo mộc đón tiếp'],
  },
  {
    id: 'facial',
    nhan: 'Chăm sóc da OxyJet',
    tieuDe: 'Phục hồi hàng rào bảo vệ da chuyên sâu',
    moTa: 'Kết hợp công nghệ oxy áp suất cao cùng tinh chất thực vật lành tính, làm dịu và cấp ẩm tức thì cho làn da căng mịn.',
    anh: '/images/facial-therapy.jpg',
    thongSo: ['60 – 90 phút', 'Tinh chất organic', 'Không xâm lấn'],
  },
  {
    id: 'stone',
    nhan: 'Massage Đá nóng',
    tieuDe: 'Giải tỏa căng cơ bằng đá bazan giữ nhiệt',
    moTa: 'Hơi ấm từ đá núi lửa kết hợp kỹ thuật ấn huyệt chuẩn xác giúp lưu thông khí huyết và xua tan mệt mỏi vùng vai gáy.',
    anh: '/images/hot-stone-massage.jpg',
    thongSo: ['Đá bazan tự nhiên', 'Tùy chỉnh 3 mức lực tay', '5 hương tinh dầu chọn lọc'],
  },
  {
    id: 'hair',
    nhan: 'Gội đầu Dưỡng sinh',
    tieuDe: 'Thư giãn da đầu với nước nấu thảo mộc tươi',
    moTa: 'Bồ kết, sả chanh, vỏ bưởi nấu thủ công kết hợp bấm huyệt cổ vai gáy mang lại giấc ngủ sâu và mái tóc chắc khỏe.',
    anh: '/images/herbal-hair-spa.jpg',
    thongSo: ['Thảo mộc nấu tươi mỗi ngày', 'Massage cổ vai gáy', 'Sấy dưỡng nhẹ nhàng'],
  },
];

const QUY_TRINH_4_BUOC = [
  {
    buoc: '01',
    ten: 'Đón tiếp & Thưởng trà ấm',
    moTa: 'Khách hàng được mời trà hoa cúc ấm, điền nhanh phiếu khảo sát thể trạng và chọn hương tinh dầu yêu thích.',
  },
  {
    buoc: '02',
    ten: 'Tùy biến liệu trình cá nhân',
    moTa: 'Lựa chọn thời lượng 45, 60 hoặc 90 phút cùng mức lực tay (Nhẹ, Vừa, Chuyên sâu) và vùng cơ thể cần tập trung.',
  },
  {
    buoc: '03',
    ten: 'Trị liệu trong phòng riêng tư',
    moTa: 'Kỹ thuật viên tay nghề cao thực hiện liệu trình trong không gian yên tĩnh, ánh sáng dịu và nhiệt độ chuẩn mực.',
  },
  {
    buoc: '04',
    ten: 'Thư giãn sau trị liệu & Tích điểm',
    moTa: 'Thưởng thức điểm tâm nhẹ, nhận tư vấn chăm sóc tại nhà và tích điểm tự động qua số điện thoại.',
  },
];

const CHON_THEO_VAN_DE = [
  {
    vanDe: 'Cứng vai gáy, ngồi máy tính nhiều',
    goiY: 'Trị Liệu Cổ Vai Gáy Chuyên Sâu',
    tim: 'Vai Gáy',
  },
  {
    vanDe: 'Đau lưng, người ê ẩm mệt mỏi',
    goiY: 'Massage Đá Nóng Thảo Mộc',
    tim: 'Đá Nóng',
  },
  {
    vanDe: 'Căng đầu, mất ngủ, stress',
    goiY: 'Gội Đầu Dưỡng Sinh',
    tim: 'Gội Đầu',
  },
  {
    vanDe: 'Da khô, xỉn màu, thiếu sức sống',
    goiY: 'Chăm Sóc Da Chuyên Sâu OxyJet',
    tim: 'OxyJet',
  },
  {
    vanDe: 'Da thô ráp, cần thanh lọc toàn thân',
    goiY: 'Tẩy Tế Bào Chết Muối Biển',
    tim: 'Tẩy Tế Bào',
  },
];

const ANH_NHOM_MAC_DINH = [
  '/images/facial-therapy.jpg',
  '/images/hot-stone-massage.jpg',
  '/images/herbal-hair-spa.jpg',
  '/images/body-scrub-ritual.jpg',
];

export default function TrangChu() {
  const containerRef = useRef(null);
  const [noiBat, setNoiBat] = useState([]);
  const [nhomDichVu, setNhomDichVu] = useState([]);
  const [danhGiaThuc, setDanhGiaThuc] = useState([]);
  const [tabChon, setTabChon] = useState(SHOWCASE_TABS[0]);

  useEffect(() => {
    dichVuService
      .layDichVuCongKhai()
      .then((res) => {
        const ds = res.data?.dichVu || [];
        setNoiBat(ds.filter((x) => x.LaNoiBat).slice(0, 3));
        setNhomDichVu(res.data?.nhomDichVu || []);
      })
      .catch(() => {});
    phieuDichVuService
      .layDanhGia()
      .then((res) => setDanhGiaThuc(res.data || []))
      .catch(() => {});
  }, []);

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      gsap.from('.hero-reveal', {
        y: 22,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
      });
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="w-full">
      {/* 1. Asymmetric Architectural Hero */}
      <section className="max-w-[1720px] mx-auto px-6 sm:px-10 lg:px-14 pt-12 sm:pt-16 pb-10">
        <div className="hero-reveal flex flex-wrap items-center gap-3 mb-7">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-auralis-surfaceLow border border-auralis-border text-xs font-medium text-auralis-muted">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>Lumina Wellness House • Mở cửa 09:00 – 21:30 mỗi ngày</span>
          </div>
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-auralis-border text-xs font-medium text-auralis-onSurface shadow-card">
            <Star className="w-3.5 h-3.5 fill-black text-black" />
            <span>4.9/5 • Hơn 1.200 lượt trị liệu hài lòng</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-end">
          <div className="lg:col-span-7 hero-reveal space-y-4">
            <div className="inline-flex items-center gap-2.5 text-xs sm:text-sm uppercase tracking-[0.24em] font-bold text-[#9C723B]">
              <span className="w-6 h-[2px] bg-[#9C723B]" />
              <span>Lumina Spa & Wellness</span>
            </div>
            <h1 className="text-4xl sm:text-6xl lg:text-[68px] font-semibold leading-[1.04] tracking-[-0.03em] text-auralis-onSurface">
              Nghệ thuật trị liệu đánh thức sự tĩnh lặng.
            </h1>
          </div>

          <div className="lg:col-span-5 space-y-6 hero-reveal">
            <p className="text-base sm:text-lg text-auralis-muted leading-relaxed">
              Từ chăm sóc da OxyJet chuyên sâu đến massage đá nóng thảo mộc và gội đầu dưỡng sinh. Tùy biến thời lượng 45–90 phút cùng hương tinh dầu bạn yêu thích.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/dich-vu"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-black hover:bg-auralis-primaryContainer text-white text-sm font-medium transition"
              >
                <span>Khám phá & Đặt lịch</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/khong-gian"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-auralis-surfaceContainer hover:bg-auralis-surfaceHigh text-auralis-onSurface text-sm font-medium transition"
              >
                <span>Xem không gian Spa</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Floated Interactive Showcase */}
      <section className="max-w-[1720px] mx-auto px-6 sm:px-10 lg:px-14 pb-16 hero-reveal">
        <div className="relative rounded-[28px] border border-auralis-border bg-white/85 glass-panel p-5 sm:p-7 shadow-luxe overflow-hidden">
          <div className="pointer-events-none absolute -top-24 -left-16 w-96 h-96 rounded-full orb-lavender blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 right-10 w-96 h-96 rounded-full orb-sky blur-3xl" />

          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 pb-5 mb-5 border-b border-auralis-border/80">
            <div className="flex flex-wrap items-center gap-1.5 bg-auralis-surfaceLow/90 p-1 rounded-full border border-auralis-border">
              {SHOWCASE_TABS.map((t) => {
                const active = tabChon.id === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTabChon(t)}
                    className={`px-4 py-2 rounded-full text-xs font-medium transition ${
                      active
                        ? 'bg-black text-white'
                        : 'text-auralis-muted hover:text-auralis-onSurface'
                    }`}
                  >
                    {t.nhan}
                  </button>
                );
              })}
            </div>

            <div className="hidden sm:flex items-center gap-2 text-xs font-medium text-auralis-muted">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>Đang nhận đặt lịch hôm nay</span>
            </div>
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 h-[320px] sm:h-[480px] rounded-2xl overflow-hidden bg-auralis-surfaceContainer">
              <img
                src={tabChon.anh}
                alt={tabChon.tieuDe}
                className="w-full h-full object-cover transition-all duration-500"
              />
            </div>

            <div className="lg:col-span-5 p-2 sm:p-6 space-y-6">
              <div className="space-y-3">
                <div className="text-[11px] uppercase tracking-[0.14em] font-semibold text-auralis-outline">
                  Trải nghiệm đặc trưng
                </div>
                <h2 className="text-2xl sm:text-4xl font-medium leading-tight text-auralis-onSurface">
                  {tabChon.tieuDe}
                </h2>
                <p className="text-sm sm:text-base text-auralis-muted leading-relaxed">
                  {tabChon.moTa}
                </p>
              </div>

              <div className="space-y-3 pt-3 border-t border-auralis-border/70">
                {tabChon.thongSo.map((item) => (
                  <div key={item} className="flex items-center gap-3 text-sm text-auralis-onSurface">
                    <span className="w-5 h-5 rounded-full bg-auralis-surfaceContainer flex items-center justify-center">
                      <Check className="w-3 h-3 text-black" />
                    </span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  to="/dich-vu"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-black hover:bg-auralis-primaryContainer text-white text-sm font-medium transition"
                >
                  <span>Đặt liệu trình này</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Full-Bleed Dark Architectural Sanctuary Band */}
      <section className="w-full bg-[#111111] text-white py-20">
        <div className="max-w-[1720px] mx-auto px-6 sm:px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <div className="text-[11px] uppercase tracking-[0.16em] font-semibold text-white/50">
              Không gian & Chuyên môn
            </div>
            <h2 className="text-3xl sm:text-5xl font-medium leading-[1.1]">
              Tách biệt khỏi ồn ào phố thị.
            </h2>
            <p className="text-white/70 text-base leading-relaxed">
              Từ phòng VIP đôi có bồn ngâm đá tự nhiên đến khu trà đạo hoa cúc sau liệu trình — mọi chi tiết tại Lumina Spa đều hướng tới sự phục hồi trọn vẹn.
            </p>

            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/15">
              <div>
                <div className="text-2xl sm:text-3xl font-semibold">100%</div>
                <div className="text-xs text-white/60 mt-1">Tinh dầu hữu cơ</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-semibold">45–90p</div>
                <div className="text-xs text-white/60 mt-1">Tùy biến thời lượng</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-semibold">4.9★</div>
                <div className="text-xs text-white/60 mt-1">Hài lòng khách hàng</div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/khong-gian"
                className="px-6 py-3 rounded-full bg-white text-black hover:bg-auralis-surfaceContainer text-sm font-medium transition"
              >
                Khám phá Không gian
              </Link>
              <Link
                to="/chuyen-gia"
                className="px-6 py-3 rounded-full border border-white/25 text-white hover:bg-white/10 text-sm font-medium transition"
              >
                Đội ngũ Chuyên viên
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="h-72 sm:h-96 rounded-3xl overflow-hidden border border-white/10">
              <img
                src="/images/vip-couple-suite.jpg"
                alt="Phòng VIP Đôi"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="h-72 sm:h-96 rounded-3xl overflow-hidden border border-white/10 sm:mt-8">
              <img
                src="/images/tea-lounge.jpg"
                alt="Khu trà đạo thư giãn"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3.5. Symptom / Need Picker (Chọn theo chỗ đau, khỏi đoán dịch vụ) */}
      <section className="max-w-[1720px] mx-auto px-6 sm:px-10 lg:px-14 py-16 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="text-[11px] uppercase tracking-[0.14em] font-semibold text-auralis-outline">
              Gợi ý theo thể trạng
            </div>
            <h2 className="text-3xl sm:text-[40px] font-medium leading-tight text-auralis-onSurface">
              Chọn theo chỗ mỏi, khỏi đoán dịch vụ
            </h2>
          </div>
          <p className="text-sm text-auralis-muted max-w-md">
            Chọn đúng tình trạng bạn đang gặp phải để xem ngay liệu trình phù hợp nhất.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {CHON_THEO_VAN_DE.map((item) => (
            <Link
              key={item.vanDe}
              to={`/dich-vu?tim=${encodeURIComponent(item.tim)}`}
              className="group bg-white rounded-3xl p-6 border border-auralis-border shadow-card hover:border-black transition flex flex-col justify-between gap-5"
            >
              <div className="space-y-2">
                <div className="text-xs text-auralis-outline font-medium">Bạn đang gặp?</div>
                <h3 className="text-base font-medium text-auralis-onSurface leading-snug">
                  {item.vanDe}
                </h3>
              </div>
              <div className="pt-3 border-t border-auralis-border flex items-center justify-between gap-2 text-xs font-semibold text-black">
                <span className="line-clamp-1">{item.goiY}</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. Service Categories Grid */}
      <section className="max-w-[1720px] mx-auto px-6 sm:px-10 lg:px-14 py-20 space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="text-[11px] uppercase tracking-[0.14em] font-semibold text-auralis-outline">
              Danh mục liệu trình
            </div>
            <h2 className="text-3xl sm:text-[42px] font-medium leading-tight text-auralis-onSurface">
              Khám phá các nhóm dịch vụ
            </h2>
          </div>
          <Link
            to="/dich-vu"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white border border-auralis-border hover:border-black text-sm font-medium text-auralis-onSurface transition"
          >
            <span>Xem toàn bộ bảng giá</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {nhomDichVu.map((nhom, idx) => (
            <Link
              key={nhom.MaNhom}
              to={`/lieu-trinh/${laySlugTuNhom(nhom, idx)}`}
              className="group bg-white rounded-3xl p-5 border border-auralis-border shadow-card hover:border-black/30 transition flex flex-col gap-4"
            >
              <div className="h-52 rounded-2xl overflow-hidden bg-auralis-surfaceLow">
                <img
                  src={ANH_NHOM_MAC_DINH[idx % ANH_NHOM_MAC_DINH.length]}
                  alt={nhom.TenNhom}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
              </div>
              <div className="space-y-1.5 px-1 pb-1">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-medium text-auralis-onSurface">{nhom.TenNhom}</h3>
                  <ArrowUpRight className="w-4 h-4 text-auralis-outline group-hover:text-black transition" />
                </div>
                <p className="text-xs text-auralis-muted leading-relaxed line-clamp-2">
                  {nhom.MoTa}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 5. Featured Treatments */}
      {noiBat.length > 0 && (
        <section className="max-w-[1720px] mx-auto px-6 sm:px-10 lg:px-14 pb-20 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <div className="text-[11px] uppercase tracking-[0.14em] font-semibold text-auralis-outline">
                Lựa chọn hàng đầu
              </div>
              <h2 className="text-3xl sm:text-[42px] font-medium text-auralis-onSurface">
                Liệu trình nổi bật
              </h2>
            </div>
            <Link
              to="/hoi-vien"
              className="text-sm font-medium text-auralis-muted hover:text-black transition"
            >
              Tìm hiểu đặc quyền tích điểm hội viên →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {noiBat.map((dv, idx) => {
              const isCenter = idx === 1;
              return (
                <div
                  key={dv.MaDV}
                  className={`rounded-3xl p-8 flex flex-col justify-between gap-6 transition ${
                    isCenter
                      ? 'bg-white border-2 border-black shadow-luxe relative'
                      : 'bg-white border border-auralis-border shadow-card'
                  }`}
                >
                  {isCenter && (
                    <span className="absolute -top-3 left-8 px-3.5 py-1 rounded-full bg-black text-white text-[10px] uppercase tracking-wider font-semibold">
                      Được yêu thích nhất
                    </span>
                  )}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-xs text-auralis-outline font-medium">
                      <span>{dv.TenNhom}</span>
                      <span>{dv.ThoiLuongMacDinh} phút</span>
                    </div>
                    <h3 className="text-xl font-medium text-auralis-onSurface">{dv.TenDV}</h3>
                    <div className="text-3xl font-semibold tracking-tight text-black">
                      {dinhDangTien(dv.DonGia)}
                    </div>
                    <p className="text-sm text-auralis-muted leading-relaxed">{dv.MoTa}</p>
                  </div>

                  <Link
                    to="/dich-vu"
                    className={`w-full py-3 rounded-full text-center text-sm font-medium transition ${
                      isCenter
                        ? 'bg-black text-white hover:bg-auralis-primaryContainer'
                        : 'bg-auralis-surfaceContainer text-auralis-onSurface hover:bg-black hover:text-white'
                    }`}
                  >
                    Chọn & Tùy biến lịch
                  </Link>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 6. Testimonials + 4-Step Timeline */}
      <section className="w-full bg-auralis-surfaceLow border-y border-auralis-border py-20">
        <div className="max-w-[1720px] mx-auto px-6 sm:px-10 lg:px-14 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4 space-y-3">
              <div className="text-[11px] uppercase tracking-[0.14em] font-semibold text-auralis-outline">
                Quy trình phục vụ
              </div>
              <h2 className="text-3xl sm:text-4xl font-medium text-auralis-onSurface leading-tight">
                Bốn bước chăm sóc tinh tế
              </h2>
              <p className="text-sm text-auralis-muted leading-relaxed">
                Mọi chi tiết từ lúc đón tiếp đến khi kết thúc đều được chuẩn hóa để bạn an tâm tận hưởng.
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {QUY_TRINH_4_BUOC.map((b) => (
                <div
                  key={b.buoc}
                  className="bg-white rounded-3xl p-6 border border-auralis-border shadow-card space-y-2"
                >
                  <div className="text-xs font-semibold text-auralis-outline">{b.buoc}</div>
                  <h3 className="text-lg font-medium text-auralis-onSurface">{b.ten}</h3>
                  <p className="text-sm text-auralis-muted leading-relaxed">{b.moTa}</p>
                </div>
              ))}
            </div>
          </div>

          {danhGiaThuc.length > 0 && (
            <div className="pt-10 border-t border-auralis-border space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="text-[11px] uppercase tracking-[0.14em] font-semibold text-auralis-outline">
                  Đánh giá thực tế từ khách hàng ({danhGiaThuc.length})
                </div>
                <Link to="/tra-cuu-lich" className="text-xs font-medium text-black hover:underline">
                  Gửi đánh giá từ phiếu đã hoàn thành →
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {danhGiaThuc.slice(0, 3).map((dg) => (
                  <div
                    key={dg.MaDanhGia}
                    className="bg-white rounded-3xl p-7 border border-auralis-border shadow-card flex flex-col justify-between gap-5"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center gap-1 text-black">
                        {[...Array(dg.SoSao || 5)].map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-black" />
                        ))}
                      </div>
                      <p className="text-sm text-auralis-onSurface leading-relaxed">
                        “{dg.NoiDung}”
                      </p>
                    </div>
                    <div className="pt-3 border-t border-auralis-border">
                      <div className="text-sm font-medium text-black">{dg.TenKhach}</div>
                      <div className="text-xs text-auralis-outline">{dg.TenDichVu}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 7. Final CTA */}
      <section className="max-w-[1720px] mx-auto px-6 sm:px-10 lg:px-14 py-20 text-center">
        <div className="rounded-[32px] bg-white border border-auralis-border py-16 px-6 shadow-luxe space-y-6">
          <h2 className="text-3xl sm:text-5xl font-medium tracking-[-0.02em] text-auralis-onSurface">
            Sẵn sàng cho khoảnh khắc tái tạo?
          </h2>
          <p className="text-sm sm:text-base text-auralis-muted max-w-lg mx-auto">
            Đặt lịch chỉ trong 30 giây, không cần đặt cọc. Tích điểm hội viên tự động qua số điện thoại.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              to="/dich-vu"
              className="px-7 py-3.5 rounded-full bg-black hover:bg-auralis-primaryContainer text-white text-sm font-medium transition"
            >
              Đặt lịch với Lumina Spa
            </Link>
            <Link
              to="/tra-cuu-lich"
              className="px-7 py-3.5 rounded-full bg-auralis-surfaceLow border border-auralis-border hover:border-black text-auralis-onSurface text-sm font-medium transition"
            >
              Tra cứu lịch đã đặt
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
