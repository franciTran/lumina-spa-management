import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Award, CheckCircle2, Clock, ShieldCheck, Sparkles } from 'lucide-react';
import { dichVuService } from '../05. Goi_API/dichVuService';

const HO_SO_CHUYEN_VIEN = {
  'Lê Thị Thu Hà': {
    anh: '/images/ktv-1.jpg',
    kinhNghiem: '6 năm kinh nghiệm',
    caLam: '09:00 – 18:00',
    moTa: 'Chuyên gia phục hồi hàng rào bảo vệ da bằng công nghệ OxyJet và phác đồ làm dịu da nhạy cảm không xâm lấn.',
    kyNang: ['OxyJet Therapy', 'Cấp ẩm sâu', 'Phục hồi da'],
  },
  'Phạm Minh Châu': {
    anh: '/images/ktv-2.jpg',
    kinhNghiem: '7 năm kinh nghiệm',
    caLam: '10:00 – 20:00',
    moTa: 'Thông thạo giải phẫu cơ và kỹ thuật ấn huyệt vùng cổ – vai – gáy kết hợp đá bazan nóng giúp giải tỏa căng cơ sâu.',
    kyNang: ['Đá nóng bazan', 'Đả thông kinh lạc', 'Giãn cơ sâu'],
  },
  'Vũ Bảo Ngọc': {
    anh: '/images/ktv-3.jpg',
    kinhNghiem: '5 năm kinh nghiệm',
    caLam: '11:00 – 21:30',
    moTa: 'Chuyên sâu liệu pháp gội đầu dưỡng sinh thảo mộc nấu tươi, khai thông huyệt đạo vùng đầu giúp cải thiện giấc ngủ.',
    kyNang: ['Thảo mộc bồ kết', 'Bấm huyệt đầu cổ', 'Thư giãn sâu'],
  },
  'Trần Mỹ Duyên': {
    anh: '/images/ktv-4.jpg',
    kinhNghiem: '5 năm kinh nghiệm',
    caLam: '09:00 – 18:00',
    moTa: 'Kinh nghiệm xử lý nhân mụn êm dịu chuẩn y khoa, kết hợp ánh sáng sinh học kháng khuẩn và phục hồi da sau mụn.',
    kyNang: ['Thanh lọc da mụn', 'Ánh sáng sinh học', 'Vô trùng y khoa'],
  },
  'Nguyễn Ngọc Ánh': {
    anh: '/images/ktv-5.jpg',
    kinhNghiem: '6 năm kinh nghiệm',
    caLam: '10:00 – 19:00',
    moTa: 'Chuyên sâu liệu trình Vitamin C làm sáng đều màu da, mờ thâm sạm kết hợp massage nâng cơ vùng mặt.',
    kyNang: ['Vitamin C Brightening', 'Nâng cơ mặt', 'Chống oxy hóa'],
  },
  'Hoàng Khánh Vân': {
    anh: '/images/ktv-10.jpg',
    kinhNghiem: '6 năm kinh nghiệm',
    caLam: '12:00 – 21:30',
    moTa: 'Tập trung giải phóng các điểm co thắt cơ vùng cổ vai gáy cho nhân viên văn phòng bằng kỹ thuật day ấn chuẩn xác.',
    kyNang: ['Trị liệu vai gáy', 'Giải cơ văn phòng', 'Lực tay chuyên sâu'],
  },
  'Đặng Thu Thảo': {
    anh: '/images/ktv-7.jpg',
    kinhNghiem: '4 năm kinh nghiệm',
    caLam: '09:30 – 18:30',
    moTa: 'Thành thạo kỹ thuật vuốt dài êm ái theo phong cách Thụy Điển giúp xua tan căng thẳng và cân bằng giấc ngủ.',
    kyNang: ['Massage Thụy Điển', 'Tinh dầu Oải hương', 'Nhịp vuốt êm ái'],
  },
  'Bùi Lan Phương': {
    anh: '/images/ktv-8.jpg',
    kinhNghiem: '5 năm kinh nghiệm',
    caLam: '11:00 – 20:00',
    moTa: 'Kết hợp gội thảo mộc dưỡng tóc cùng liệu trình đắp mặt nạ ngọc trai sáng mịn mang lại trải nghiệm thư giãn kép.',
    kyNang: ['Ủ tóc bưởi non', 'Mặt nạ ngọc trai', 'Bấm huyệt mặt'],
  },
  'Lý Thanh Tâm': {
    anh: '/images/ktv-9.jpg',
    kinhNghiem: '4 năm kinh nghiệm',
    caLam: '09:00 – 18:00',
    moTa: 'Chuyên trách các liệu trình tẩy tế bào chết muối biển khoáng & sữa tươi giúp bề mặt da toàn thân sáng mịn tự nhiên.',
    kyNang: ['Tẩy muối biển', 'Sữa tươi dưỡng ẩm', 'Chăm sóc Body'],
  },
  'Võ Minh Thư': {
    anh: '/images/ktv-11.jpg',
    kinhNghiem: '5 năm kinh nghiệm',
    caLam: '12:30 – 21:30',
    moTa: 'Phụ trách quy trình xông hơi thảo dược thải độc và ủ dưỡng yến mạch – mật ong phục hồi độ ẩm toàn thân.',
    kyNang: ['Xông hơi thảo dược', 'Ủ dưỡng yến mạch', 'Phục hồi da Body'],
  },
};

const ANH_DU_PHONG = ['/images/ktv-1.jpg', '/images/ktv-2.jpg', '/images/ktv-3.jpg'];

const BO_LOC_CHUYEN_MON = [
  { key: '', label: 'Tất cả chuyên viên' },
  { key: 'da|mụn|vitamin', label: 'Chăm sóc da' },
  { key: 'massage|vai gáy|đá nóng', label: 'Massage trị liệu' },
  { key: 'gội', label: 'Gội đầu dưỡng sinh' },
  { key: 'tẩy|xông hơi|yến mạch|muối', label: 'Chăm sóc Body & Spa' },
];

export default function TrangChuyenGia() {
  const [dsKtv, setDsKtv] = useState([]);
  const [dangTai, setDangTai] = useState(true);
  const [locChuyenMon, setLocChuyenMon] = useState('');

  useEffect(() => {
    dichVuService
      .layDichVuCongKhai()
      .then((res) => setDsKtv(res.data?.ktv || []))
      .finally(() => setDangTai(false));
  }, []);

  const dsHienThi = useMemo(() => {
    if (!locChuyenMon) return dsKtv;
    const parts = locChuyenMon.split('|');
    return dsKtv.filter((k) =>
      parts.some((p) => (k.ChuyenMon || '').toLowerCase().includes(p))
    );
  }, [dsKtv, locChuyenMon]);

  return (
    <div className="pb-20">
      {/* Hero Banner with Team Photo */}
      <section className="w-full bg-white border-b border-auralis-border">
        <div className="max-w-[1720px] mx-auto px-6 sm:px-10 lg:px-14 py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-auralis-surfaceLow border border-auralis-border text-xs font-medium text-auralis-muted">
              <Award className="w-3.5 h-3.5 text-black" />
              <span>Đội ngũ Kỹ thuật viên Lumina Spa</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-semibold leading-[1.06] tracking-[-0.025em] text-auralis-onSurface">
              Những bàn tay tận tâm đứng sau từng liệu trình.
            </h1>
            <p className="text-base text-auralis-muted leading-relaxed max-w-xl">
              Mỗi chuyên viên đều trải qua quá trình đào tạo bài bản về giải phẫu cơ – huyệt đạo và quy chuẩn vô trùng y khoa trước khi trực tiếp phục vụ khách hàng.
            </p>

            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-auralis-border max-w-lg">
              <div>
                <div className="text-2xl font-semibold text-black">600+</div>
                <div className="text-xs text-auralis-outline mt-0.5">Giờ thực hành</div>
              </div>
              <div>
                <div className="text-2xl font-semibold text-black">100%</div>
                <div className="text-xs text-auralis-outline mt-0.5">Chứng chỉ Spa</div>
              </div>
              <div>
                <div className="text-2xl font-semibold text-black">4.9★</div>
                <div className="text-xs text-auralis-outline mt-0.5">Đánh giá hài lòng</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-[320px] sm:h-[420px] rounded-[28px] overflow-hidden border border-auralis-border shadow-luxe">
              <img
                src="/images/team-spa.jpg"
                alt="Đội ngũ chuyên viên Lumina Spa"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Filter + Specialists Grid */}
      <section className="max-w-[1720px] mx-auto px-6 sm:px-10 lg:px-14 py-14 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h2 className="text-2xl sm:text-3xl font-medium text-auralis-onSurface">
            Hồ sơ Chuyên viên ({dsHienThi.length})
          </h2>
          <div className="flex flex-wrap gap-2">
            {BO_LOC_CHUYEN_MON.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => setLocChuyenMon(item.key)}
                className={`px-4 py-2 rounded-full text-xs font-medium transition ${
                  locChuyenMon === item.key
                    ? 'bg-black text-white'
                    : 'bg-white border border-auralis-border text-auralis-muted hover:text-black'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {dangTai ? (
          <div className="py-16 text-center text-sm text-auralis-muted">
            Đang tải danh sách chuyên viên...
          </div>
        ) : dsHienThi.length === 0 ? (
          <div className="py-16 text-center text-sm text-auralis-muted bg-white rounded-3xl border border-auralis-border">
            Không có chuyên viên thuộc nhóm chuyên môn này.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {dsHienThi.map((ktv, idx) => {
              const hs = HO_SO_CHUYEN_VIEN[ktv.HoTen] || {
                anh: ANH_DU_PHONG[idx % ANH_DU_PHONG.length],
                kinhNghiem: '4+ năm kinh nghiệm',
                caLam: '09:00 – 21:00',
                moTa: 'Thành thạo điều chỉnh lực tay Nhẹ – Vừa – Chuyên sâu theo phản hồi cơ thể và kết hợp tinh dầu phù hợp.',
                kyNang: ['Trị liệu thư giãn', 'Chăm sóc da', 'Tinh dầu hữu cơ'],
              };

              return (
                <div
                  key={ktv.MaNV}
                  className="bg-white rounded-3xl border border-auralis-border overflow-hidden shadow-card hover:border-black/30 transition flex flex-col"
                >
                  <div className="h-80 bg-[#f4f0ed] relative overflow-hidden">
                    <img
                      src={hs.anh}
                      alt={ktv.HoTen}
                      className="w-full h-full object-cover object-top"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full glass-panel text-[11px] font-medium text-black border border-white/60">
                        {hs.kinhNghiem}
                      </span>
                    </div>
                    <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between text-white">
                      <div>
                        <div className="text-[11px] uppercase tracking-wider text-white/75">
                          Chuyên viên trị liệu
                        </div>
                        <h3 className="text-xl font-medium">{ktv.HoTen}</h3>
                      </div>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                        Sẵn sàng
                      </span>
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                    <div className="space-y-3.5">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-auralis-surfaceLow border border-auralis-border font-medium text-auralis-onSurface">
                          <Sparkles className="w-3.5 h-3.5" />
                          {ktv.ChuyenMon || 'Trị liệu tổng hợp'}
                        </span>
                        <span className="inline-flex items-center gap-1 text-auralis-outline shrink-0">
                          <Clock className="w-3.5 h-3.5" />
                          {hs.caLam}
                        </span>
                      </div>

                      <p className="text-sm text-auralis-muted leading-relaxed">{hs.moTa}</p>

                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {hs.kyNang.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 rounded-full bg-auralis-surfaceLow text-[11px] text-auralis-onSurface"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <Link
                      to={`/dich-vu?ktv=${ktv.MaNV}`}
                      className="w-full py-3 rounded-full bg-black hover:bg-auralis-primaryContainer text-white text-sm font-medium flex items-center justify-center gap-2 transition"
                    >
                      <span>Đặt lịch với {ktv.HoTen}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Training Standards */}
      <section className="max-w-[1720px] mx-auto px-6 sm:px-10 lg:px-14 pt-4">
        <div className="rounded-3xl bg-white border border-auralis-border p-8 sm:p-10 shadow-card grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: ShieldCheck,
              tieuDe: 'Tuyển chọn khắt khe',
              moTa: 'Chuyên viên có ít nhất 3 năm kinh nghiệm thực tế và vượt qua kỳ kiểm tra tay nghề định kỳ hàng quý.',
            },
            {
              icon: CheckCircle2,
              tieuDe: 'Lắng nghe thể trạng',
              moTa: 'Luôn hỏi thăm mức lực tay (Nhẹ / Vừa / Chuyên sâu) trong 5 phút đầu tiên để điều chỉnh kịp thời.',
            },
            {
              icon: Sparkles,
              tieuDe: 'Tận tâm & Kín đáo',
              moTa: 'Tác phong nhẹ nhàng, không trò chuyện ồn ào trong phòng trị liệu để giữ trọn sự tĩnh lặng cho khách.',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.tieuDe} className="space-y-2.5">
                <div className="w-10 h-10 rounded-2xl bg-auralis-surfaceLow border border-auralis-border flex items-center justify-center">
                  <Icon className="w-4 h-4 text-black" />
                </div>
                <h3 className="text-base font-medium text-auralis-onSurface">{item.tieuDe}</h3>
                <p className="text-sm text-auralis-muted leading-relaxed">{item.moTa}</p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
