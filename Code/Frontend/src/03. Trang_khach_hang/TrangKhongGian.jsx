import { Link } from 'react-router-dom';
import { ArrowUpRight, ShieldCheck, Sparkles, VolumeX, Wind } from 'lucide-react';

const KHU_VUC = [
  {
    ma: '01',
    ten: 'Sảnh Tĩnh Lặng & Hồ Phản Chiếu',
    phanLoai: 'Khu vực Đón tiếp',
    moTa: 'Thiết kế tường đá vôi thô mộc, ánh sáng khuếch tán tự nhiên và mặt nước tĩnh giúp hạ nhịp tim ngay từ bước chân đầu tiên.',
    anh: '/images/hero-spa.jpg',
    chiTiet: ['Nhiệt độ ổn định 24°C', 'Hương khuếch tán sả chanh & gỗ tuyết tùng'],
  },
  {
    ma: '02',
    ten: 'Phòng VIP Đôi & Bồn Ngâm Đá',
    phanLoai: 'Phòng Trị Liệu Riêng Tư',
    moTa: 'Không gian tách biệt dành cho cặp đôi hoặc khách hàng yêu cầu sự riêng tư tuyệt đối, trang bị bồn ngâm thảo mộc và phòng xông hơi khô.',
    anh: '/images/vip-couple-suite.jpg',
    chiTiet: ['2 giường trị liệu chuẩn công thái học', 'Bồn ngâm thảo mộc & phòng tắm riêng'],
  },
  {
    ma: '03',
    ten: 'Phòng Trị Liệu Da Công Nghệ Cao',
    phanLoai: 'Chăm Sóc Da Chuyên Sâu',
    moTa: 'Vô trùng chuẩn y khoa kết hợp ánh sáng dịu nhẹ, giường sưởi ấm mùa lạnh và hệ thống OxyJet áp suất tinh khiết.',
    anh: '/images/facial-therapy.jpg',
    chiTiet: ['Khăn cotton hữu cơ tiệt trùng', 'Tinh chất thực vật không hương liệu'],
  },
  {
    ma: '04',
    ten: 'Khu Gội Đầu Thảo Mộc & Trà Đạo',
    phanLoai: 'Dưỡng Sinh & Thư Giãn',
    moTa: 'Nơi kết thúc hành trình bằng tách trà hoa cúc ấm, tiếng nước chảy nhẹ và liệu pháp ấn huyệt đầu – cổ – vai gáy.',
    anh: '/images/tea-lounge.jpg',
    chiTiet: ['Trà thảo mộc pha tươi mỗi lượt', 'Gối thảo dược chườm ấm vùng cổ'],
  },
];

const TIEU_CHUAN = [
  {
    icon: VolumeX,
    tieuDe: 'Cách âm đa lớp',
    moTa: 'Mỗi phòng trị liệu được cách âm độc lập, chỉ giữ lại âm thanh tần số thư giãn 432Hz.',
  },
  {
    icon: Wind,
    tieuDe: '100% Tinh dầu nguyên chất',
    moTa: 'Chưng cất lôi cuốn hơi nước từ vùng nguyên liệu sạch, không pha hương liệu tổng hợp.',
  },
  {
    icon: ShieldCheck,
    tieuDe: 'Chuẩn vô trùng y khoa',
    moTa: 'Toàn bộ khăn, ga giường và dụng cụ đá nóng được thay mới và tiệt trùng sau mỗi lượt khách.',
  },
  {
    icon: Sparkles,
    tieuDe: 'Ánh sáng sinh học dịu mắt',
    moTa: 'Sử dụng ánh sáng tự nhiên kết hợp đèn hắt gián tiếp 2700K bảo vệ thị giác khi nằm ngửa.',
  },
];

export default function TrangKhongGian() {
  return (
    <div className="pb-16">
      {/* Hero Banner Full-width */}
      <section className="w-full bg-[#111111] text-white">
        <div className="max-w-[1720px] mx-auto px-6 sm:px-10 lg:px-14 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-medium text-white/80">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>Kiến trúc & Triết lý Lumina</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-medium leading-[1.08] tracking-[-0.025em]">
              Nơi kiến trúc tối giản nâng niu từng giác quan.
            </h1>
            <p className="text-white/70 text-base leading-relaxed max-w-xl">
              Chúng tôi loại bỏ mọi chi tiết thừa để giữ lại những vật liệu nguyên bản nhất: đá vôi, gỗ sồi, vải lanh tự nhiên và ánh sáng dịu nhẹ.
            </p>
            <div className="pt-2">
              <Link
                to="/dich-vu"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black hover:bg-auralis-surfaceContainer text-sm font-medium transition"
              >
                <span>Đặt lịch trải nghiệm không gian</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-[340px] sm:h-[440px] rounded-3xl overflow-hidden border border-white/15">
              <img
                src="/images/vip-couple-suite.jpg"
                alt="Phòng VIP Đôi Lumina Spa"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4 Architectural Zones */}
      <section className="max-w-[1720px] mx-auto px-6 sm:px-10 lg:px-14 py-16 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="text-[11px] uppercase tracking-[0.14em] font-semibold text-auralis-outline">
              Hệ thống phòng trị liệu
            </div>
            <h2 className="text-3xl sm:text-[40px] font-medium text-auralis-onSurface">
              Bốn phân khu chuyên biệt
            </h2>
          </div>
          <p className="text-sm text-auralis-muted max-w-md">
            Mỗi khu vực được thiết kế theo chức năng trị liệu riêng, đảm bảo sự riêng tư và thoải mái tối đa.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {KHU_VUC.map((kv) => (
            <div
              key={kv.ma}
              className="bg-white rounded-3xl border border-auralis-border overflow-hidden shadow-card flex flex-col"
            >
              <div className="h-72 sm:h-80 overflow-hidden bg-auralis-surfaceLow relative">
                <img
                  src={kv.anh}
                  alt={kv.ten}
                  className="w-full h-full object-cover hover:scale-105 transition duration-700"
                />
                <span className="absolute top-4 left-4 px-3.5 py-1 rounded-full glass-panel text-xs font-medium text-black border border-white/60">
                  {kv.ma} • {kv.phanLoai}
                </span>
              </div>
              <div className="p-8 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <h3 className="text-2xl font-medium text-auralis-onSurface">{kv.ten}</h3>
                  <p className="text-sm text-auralis-muted leading-relaxed">{kv.moTa}</p>
                </div>
                <div className="pt-4 border-t border-auralis-border flex flex-wrap gap-2">
                  {kv.chiTiet.map((ct) => (
                    <span
                      key={ct}
                      className="px-3 py-1.5 rounded-full bg-auralis-surfaceLow border border-auralis-border text-xs text-auralis-onSurface"
                    >
                      {ct}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Standards Grid */}
      <section className="max-w-[1720px] mx-auto px-6 sm:px-10 lg:px-14 pt-4">
        <div className="rounded-3xl bg-white border border-auralis-border p-8 sm:p-12 shadow-card">
          <div className="mb-10 space-y-2">
            <div className="text-[11px] uppercase tracking-[0.14em] font-semibold text-auralis-outline">
              Cam kết vận hành
            </div>
            <h2 className="text-2xl sm:text-3xl font-medium text-auralis-onSurface">
              Tiêu chuẩn tại Lumina Spa
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {TIEU_CHUAN.map((tc) => {
              const Icon = tc.icon;
              return (
                <div key={tc.tieuDe} className="space-y-3">
                  <div className="w-11 h-11 rounded-2xl bg-auralis-surfaceLow border border-auralis-border flex items-center justify-center text-black">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-medium text-auralis-onSurface">{tc.tieuDe}</h3>
                  <p className="text-sm text-auralis-muted leading-relaxed">{tc.moTa}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
