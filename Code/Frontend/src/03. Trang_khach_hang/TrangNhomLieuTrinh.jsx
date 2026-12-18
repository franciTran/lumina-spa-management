import { useEffect, useMemo, useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check, Clock, Droplets, Flame, Leaf, Sparkles } from 'lucide-react';
import { dichVuService } from '../05. Goi_API/dichVuService';
import { dinhDangTien } from '../01. Hinh_anh_tai_nguyen/dinhDang';
import TheDichVu from '../02. Thanh_phan_giao_dien/TheDichVu';

const SLUG_THEO_MA_NHOM = {
  1: 'cham-soc-da-mat',
  2: 'massage-da-nong',
  3: 'goi-dau-duong-sinh',
  4: 'tay-te-bao-chet',
};

const MA_NHOM_THEO_SLUG = {
  'cham-soc-da-mat': { ma: 1, kw: ['da', 'oxyjet', 'mặt', 'vitamin'] },
  'massage-da-nong': { ma: 2, kw: ['massage', 'đá nóng', 'body'] },
  'goi-dau-duong-sinh': { ma: 3, kw: ['gội', 'dưỡng sinh', 'tóc'] },
  'tay-te-bao-chet': { ma: 4, kw: ['tẩy', 'tế bào', 'muối', 'ủ'] },
};

export function laySlugTuNhom(nhom, idx = 0) {
  if (SLUG_THEO_MA_NHOM[nhom?.MaNhom]) return SLUG_THEO_MA_NHOM[nhom.MaNhom];
  const keys = Object.keys(MA_NHOM_THEO_SLUG);
  return keys[idx % keys.length];
}

/* 1. LAYOUT CHĂM SÓC DA MẶT: Editorial Sáng + Ảnh Toàn Cảnh + Quy trình Y khoa 3 bước */
function LayoutFacial({ dsLoc, dangTai, onChonDichVu }) {
  return (
    <div className="pb-20">
      <section className="max-w-[1720px] mx-auto px-6 sm:px-10 lg:px-14 pt-14 pb-10 text-center space-y-6">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-auralis-surfaceLow border border-auralis-border text-xs font-medium text-auralis-muted">
          <Droplets className="w-3.5 h-3.5 text-black" />
          <span>OxyJet Therapy • Phục hồi sinh học không xâm lấn</span>
        </div>
        <h1 className="text-4xl sm:text-6xl font-semibold tracking-[-0.03em] text-auralis-onSurface max-w-4xl mx-auto leading-[1.06]">
          Làn da tinh khiết, phục hồi từ tầng biểu bì sâu.
        </h1>
        <p className="text-base text-auralis-muted max-w-2xl mx-auto leading-relaxed">
          Công nghệ oxy áp suất cao đưa tinh chất Vitamin C & Hyaluronic B5 thẩm thấu tự nhiên mà không gây kích ứng, phù hợp cả làn da nhạy cảm nhất.
        </p>
      </section>

      <section className="max-w-[1720px] mx-auto px-6 sm:px-10 lg:px-14 pb-16">
        <div className="relative h-[360px] sm:h-[520px] rounded-[32px] overflow-hidden border border-auralis-border shadow-luxe">
          <img src="/images/oxyjet-serum.jpg" alt="Chăm sóc da mặt" className="w-full h-full object-cover" />
          <div className="absolute bottom-5 left-5 right-5 sm:left-8 sm:right-auto sm:max-w-lg glass-panel rounded-2xl p-5 border border-white/60 grid grid-cols-3 gap-4">
            <div>
              <div className="text-lg font-semibold text-black">98%</div>
              <div className="text-[11px] text-auralis-muted">Oxy tinh khiết</div>
            </div>
            <div>
              <div className="text-lg font-semibold text-black">0%</div>
              <div className="text-[11px] text-auralis-muted">Cồn & Hương liệu</div>
            </div>
            <div>
              <div className="text-lg font-semibold text-black">45–90p</div>
              <div className="text-[11px] text-auralis-muted">Tùy biến thời lượng</div>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full bg-white border-y border-auralis-border py-16">
        <div className="max-w-[1720px] mx-auto px-6 sm:px-10 lg:px-14 space-y-8">
          <div className="text-xs uppercase tracking-[0.14em] font-semibold text-auralis-outline">
            Phác đồ 3 giai đoạn
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { buoc: '01', ten: 'Thanh lọc đa tầng', moTa: 'Tẩy trang dịu nhẹ, xông hơi ấm mở lỗ chân lông và hút bã nhờn bằng đầu thủy lực.' },
              { buoc: '02', ten: 'Đẩy OxyJet & Serum', moTa: 'Phun oxy áp suất cao kết hợp tinh chất B5/Vitamin C giúp da căng bóng tức thì.' },
              { buoc: '03', ten: 'Đắp mặt nạ & Nâng cơ', moTa: 'Mặt nạ tảo biển làm dịu kết hợp massage nâng cơ vùng mặt và cổ.' },
            ].map((b) => (
              <div key={b.buoc} className="p-6 rounded-3xl bg-auralis-surfaceLow border border-auralis-border space-y-2">
                <div className="text-xs font-semibold text-auralis-outline">{b.buoc}</div>
                <h3 className="text-xl font-medium text-auralis-onSurface">{b.ten}</h3>
                <p className="text-sm text-auralis-muted leading-relaxed">{b.moTa}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-[1720px] mx-auto px-6 sm:px-10 lg:px-14 pt-16 space-y-8">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl sm:text-3xl font-medium text-auralis-onSurface">Các gói Chăm sóc Da mặt</h2>
          <Link to="/dich-vu?nhom=1" className="text-sm font-medium text-black hover:underline">Đặt lịch ngay →</Link>
        </div>
        {!dangTai && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {dsLoc.map((dv) => (
              <TheDichVu key={dv.MaDV} dichVu={dv} onChon={() => onChonDichVu(dv)} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

/* 2. LAYOUT MASSAGE ĐÁ NÓNG: Chia đôi 50/50 + Bộ chọn Tương tác Lực tay & Tinh dầu */
const LUC_TAY_DEMO = [
  { ma: 'Nhẹ nhàng', moTa: 'Nhịp vuốt chậm rãi, thư giãn hệ thần kinh, phù hợp khách thích êm dịu hoặc lần đầu trải nghiệm.' },
  { ma: 'Vừa phải', moTa: 'Cân bằng giữa thư giãn và day ấn huyệt, giải tỏa mỏi cơ văn phòng vùng cổ vai gáy.' },
  { ma: 'Chuyên sâu', moTa: 'Tác động sâu vào các bó cơ căng cứng bằng đá bazan nóng và kỹ thuật ấn huyệt trị liệu.' },
];
const TINH_DAU_DEMO = ['Oải hương', 'Sả chanh', 'Hoa nhài', 'Bưởi non', 'Tràm trà'];

function LayoutHotStone({ dsLoc, dangTai, onChonDichVu }) {
  const [lucChon, setLucChon] = useState(LUC_TAY_DEMO[1]);
  const [dauChon, setDauChon] = useState(TINH_DAU_DEMO[0]);

  return (
    <div className="pb-20">
      <section className="w-full bg-[#111111] text-white">
        <div className="max-w-[1720px] mx-auto grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-6 h-[380px] lg:h-[640px]">
            <img src="/images/aromatherapy-oil.jpg" alt="Massage đá nóng" className="w-full h-full object-cover" />
          </div>

          <div className="lg:col-span-6 p-8 sm:p-12 lg:p-16 flex flex-col justify-center space-y-8">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-white/60 font-semibold">
                <Flame className="w-4 h-4" />
                <span>Hot Basalt Therapy</span>
              </div>
              <h1 className="text-4xl sm:text-5xl font-medium leading-[1.08]">
                Massage Đá nóng Thảo mộc
              </h1>
              <p className="text-white/70 text-sm sm:text-base leading-relaxed">
                Hơi ấm từ đá núi lửa kết hợp tinh dầu hữu cơ giúp giãn cơ sâu và phục hồi năng lượng. Chọn thử thông số trước khi đặt lịch:
              </p>
            </div>

            <div className="space-y-3">
              <div className="text-xs uppercase tracking-wider text-white/55">1. Chọn thử mức lực tay</div>
              <div className="flex flex-wrap gap-2">
                {LUC_TAY_DEMO.map((lt) => (
                  <button
                    key={lt.ma}
                    type="button"
                    onClick={() => setLucChon(lt)}
                    className={`px-4 py-2 rounded-full text-xs font-medium transition ${
                      lucChon.ma === lt.ma ? 'bg-white text-black' : 'bg-white/10 text-white/80 hover:bg-white/20'
                    }`}
                  >
                    {lt.ma}
                  </button>
                ))}
              </div>
              <p className="text-xs text-white/75 bg-white/5 border border-white/10 rounded-2xl p-4">
                {lucChon.moTa}
              </p>
            </div>

            <div className="space-y-3">
              <div className="text-xs uppercase tracking-wider text-white/55">2. Hương tinh dầu nguyên chất</div>
              <div className="flex flex-wrap gap-2">
                {TINH_DAU_DEMO.map((td) => (
                  <button
                    key={td}
                    type="button"
                    onClick={() => setDauChon(td)}
                    className={`px-3.5 py-1.5 rounded-full text-xs transition ${
                      dauChon === td ? 'bg-white text-black font-medium' : 'border border-white/20 text-white/75'
                    }`}
                  >
                    {td}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-[1720px] mx-auto px-6 sm:px-10 lg:px-14 pt-16 space-y-8">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl sm:text-3xl font-medium text-auralis-onSurface">
            Liệu trình Massage (Tinh dầu gợi ý: {dauChon})
          </h2>
          <Link to="/dich-vu?nhom=2" className="px-5 py-2.5 rounded-full bg-black text-white text-xs font-medium">
            Đặt lịch ngay
          </Link>
        </div>
        {!dangTai && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {dsLoc.map((dv) => (
              <TheDichVu key={dv.MaDV} dichVu={dv} onChon={() => onChonDichVu(dv)} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

/* 3. LAYOUT GỘI ĐẦU DƯỠNG SINH: Magazine Bento Thảo Mộc + Danh sách hàng ngang */
function LayoutHerbalHair({ dsLoc, dangTai, onChonDichVu }) {
  return (
    <div className="pb-20">
      <section className="max-w-[1720px] mx-auto px-6 sm:px-10 lg:px-14 pt-14 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-auralis-surfaceLow border border-auralis-border text-xs font-medium text-auralis-muted">
              <Leaf className="w-3.5 h-3.5 text-black" />
              <span>Thảo mộc nấu tươi mỗi sáng</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-semibold leading-[1.08] text-auralis-onSurface">
              Gội đầu Dưỡng sinh & Bấm huyệt Thư giãn.
            </h1>
            <p className="text-base text-auralis-muted leading-relaxed">
              Không hóa chất tạo bọt công nghiệp. Nước gội được đun chậm từ bồ kết nướng, vỏ bưởi, sả chanh và hương nhu giúp làm sạch dịu nhẹ và đưa bạn vào giấc ngủ sâu.
            </p>
          </div>
          <div className="lg:col-span-7 grid grid-cols-3 gap-4">
            <div className="col-span-2 h-80 rounded-3xl overflow-hidden border border-auralis-border">
              <img src="/images/herbal-hair-spa.jpg" alt="Gội đầu thảo mộc" className="w-full h-full object-cover" />
            </div>
            <div className="col-span-1 h-80 rounded-3xl overflow-hidden border border-auralis-border">
              <img src="/images/tea-lounge.jpg" alt="Trà thảo mộc" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-[1720px] mx-auto px-6 sm:px-10 lg:px-14 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            { ten: 'Bồ kết nướng thơm', congDung: 'Làm sạch dịu nhẹ, giảm gãy rụng và tạo độ bóng tự nhiên cho sợi tóc.' },
            { ten: 'Vỏ bưởi & Sả chanh', congDung: 'Tinh dầu vỏ bưởi kích thích nang tóc, hương sả chanh giúp giải cảm, nhẹ đầu.' },
            { ten: 'Gối thảo dược chườm ấm', congDung: 'Làm ấm vùng đốt sống cổ trong suốt thời gian gội, giảm đau mỏi vai gáy.' },
          ].map((nl) => (
            <div key={nl.ten} className="bg-white rounded-3xl p-7 border border-auralis-border shadow-card space-y-2">
              <Sparkles className="w-4 h-4 text-black" />
              <h3 className="text-lg font-medium text-auralis-onSurface">{nl.ten}</h3>
              <p className="text-sm text-auralis-muted leading-relaxed">{nl.congDung}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-[1720px] mx-auto px-6 sm:px-10 lg:px-14 pt-12 space-y-6">
        <h2 className="text-2xl sm:text-3xl font-medium text-auralis-onSurface">Bảng giá Gội đầu Dưỡng sinh</h2>
        {!dangTai && (
          <div className="space-y-4">
            {dsLoc.map((dv) => (
              <div
                key={dv.MaDV}
                className="bg-white rounded-3xl border border-auralis-border p-5 sm:p-6 shadow-card flex flex-col md:flex-row md:items-center justify-between gap-5 hover:border-black/40 transition"
              >
                <div className="flex items-center gap-5">
                  <img
                    src="/images/herbal-hair-spa.jpg"
                    alt={dv.TenDV}
                    className="w-24 h-20 rounded-2xl object-cover shrink-0 hidden sm:block"
                  />
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-xs text-auralis-outline">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{dv.ThoiLuongMacDinh} phút</span>
                    </div>
                    <h3 className="text-lg font-medium text-auralis-onSurface">{dv.TenDV}</h3>
                    <p className="text-xs text-auralis-muted max-w-2xl">{dv.MoTa}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between md:justify-end gap-5 shrink-0">
                  <span className="text-xl font-semibold text-black">{dinhDangTien(dv.DonGia)}</span>
                  <button
                    type="button"
                    onClick={() => onChonDichVu(dv)}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-black text-white text-xs font-medium hover:bg-auralis-primaryContainer transition"
                  >
                    <span>Đặt lịch</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

/* 4. LAYOUT TẨY TẾ BÀO CHẾT: Sticky 2 Cột (Trái cố định ảnh & triết lý, Phải cuộn quy trình & dịch vụ) */
function LayoutBodyScrub({ dsLoc, dangTai, onChonDichVu }) {
  return (
    <div className="max-w-[1720px] mx-auto px-6 sm:px-10 lg:px-14 py-14">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
          <div className="text-[11px] uppercase tracking-[0.14em] font-semibold text-auralis-outline">
            Body Exfoliation & Polish
          </div>
          <h1 className="text-4xl sm:text-5xl font-semibold leading-[1.08] text-auralis-onSurface">
            Tẩy tế bào chết & Ủ dưỡng Toàn thân.
          </h1>
          <p className="text-base text-auralis-muted leading-relaxed">
            Hạt muối biển khoáng mịn kết hợp cám gạo và bơ hạt mỡ hữu cơ giúp làm mới bề mặt da nhẹ nhàng mà vẫn giữ trọn độ ẩm tự nhiên.
          </p>
          <div className="h-80 rounded-3xl overflow-hidden border border-auralis-border shadow-card">
            <img src="/images/body-scrub-ritual.jpg" alt="Tẩy tế bào chết" className="w-full h-full object-cover" />
          </div>
        </div>

        <div className="lg:col-span-7 space-y-10">
          <div className="bg-white rounded-3xl border border-auralis-border p-8 space-y-5 shadow-card">
            <h2 className="text-xl font-medium text-auralis-onSurface">Trình tự thanh lọc 3 bước</h2>
            {[
              'Xông ấm làm mềm lớp sừng tự nhiên trước khi tẩy.',
              'Massage toàn thân với muối khoáng & tinh dầu cam ngọt giúp kích thích tuần hoàn.',
              'Ủ dưỡng bơ hạt mỡ Shea Butter và tắm nước ấm trong phòng riêng.',
            ].map((text) => (
              <div key={text} className="flex items-start gap-3 text-sm text-auralis-muted">
                <span className="w-5 h-5 rounded-full bg-auralis-surfaceContainer flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-3 h-3 text-black" />
                </span>
                <span>{text}</span>
              </div>
            ))}
          </div>

          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-medium text-auralis-onSurface">Các gói dịch vụ toàn thân</h2>
              <Link to="/dich-vu?nhom=4" className="inline-flex items-center gap-1 text-sm font-medium text-black hover:underline">
                <span>Đặt lịch</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
            {!dangTai && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {dsLoc.map((dv) => (
                  <TheDichVu key={dv.MaDV} dichVu={dv} onChon={() => onChonDichVu(dv)} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function TrangNhomLieuTrinh() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const cauHinh = MA_NHOM_THEO_SLUG[slug];

  const [dsDichVu, setDsDichVu] = useState([]);
  const [dangTai, setDangTai] = useState(true);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setDangTai(true);
    dichVuService
      .layDichVuCongKhai()
      .then((res) => setDsDichVu(res.data?.dichVu || []))
      .finally(() => setDangTai(false));
  }, [slug]);

  const dsLoc = useMemo(() => {
    if (!cauHinh) return [];
    const theoMa = dsDichVu.filter((dv) => Number(dv.MaNhom) === cauHinh.ma);
    if (theoMa.length > 0) return theoMa;
    return dsDichVu.filter((dv) =>
      cauHinh.kw.some((kw) => `${dv.TenDV} ${dv.TenNhom}`.toLowerCase().includes(kw))
    );
  }, [dsDichVu, cauHinh]);

  if (!cauHinh) {
    return <Navigate to="/dich-vu" replace />;
  }

  const chonDichVu = (dv) => navigate(`/dich-vu?nhom=${dv.MaNhom}`);

  if (slug === 'cham-soc-da-mat') {
    return <LayoutFacial dsLoc={dsLoc} dangTai={dangTai} onChonDichVu={chonDichVu} />;
  }
  if (slug === 'massage-da-nong') {
    return <LayoutHotStone dsLoc={dsLoc} dangTai={dangTai} onChonDichVu={chonDichVu} />;
  }
  if (slug === 'goi-dau-duong-sinh') {
    return <LayoutHerbalHair dsLoc={dsLoc} dangTai={dangTai} onChonDichVu={chonDichVu} />;
  }
  return <LayoutBodyScrub dsLoc={dsLoc} dangTai={dangTai} onChonDichVu={chonDichVu} />;
}
