import { Link } from 'react-router-dom';

export default function FooterKhachHang() {
  return (
    <footer className="border-t border-auralis-border bg-auralis-surfaceLow/80 w-full">
      <div className="max-w-[1720px] mx-auto px-6 sm:px-10 lg:px-14 py-16 grid grid-cols-1 md:grid-cols-12 gap-10">
        <div className="md:col-span-4 space-y-4">
          <div className="flex items-center gap-3">
            <img src="/images/logo-lumina.svg" alt="Lumina Spa Logo" className="w-10 h-10" />
            <div className="leading-none">
              <div className="text-xl font-bold tracking-[-0.03em] text-black">
                LUMINA <span className="font-medium text-[#9C723B]">SPA</span>
              </div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-[#9C723B] font-semibold mt-0.5">
                Wellness & Beauty House
              </div>
            </div>
          </div>
          <p className="text-sm text-auralis-muted leading-relaxed max-w-sm">
            Không gian trị liệu kiến trúc tối giản — nơi cơ thể được lắng nghe và tái tạo năng lượng bằng tinh dầu thiên nhiên nguyên chất.
          </p>
          <div className="pt-2 flex flex-wrap gap-2">
            <Link
              to="/dich-vu"
              className="inline-flex items-center px-5 py-2.5 rounded-full bg-black text-white text-xs font-medium hover:bg-auralis-primaryContainer transition"
            >
              Đặt lịch trực tuyến
            </Link>
            <Link
              to="/tra-cuu-lich"
              className="inline-flex items-center px-5 py-2.5 rounded-full bg-white border border-auralis-border text-auralis-onSurface text-xs font-medium hover:border-black transition"
            >
              Tra cứu lịch
            </Link>
          </div>
        </div>

        <div className="md:col-span-2 space-y-3 text-sm">
          <div className="text-[11px] uppercase tracking-[0.08em] font-semibold text-auralis-outline">
            Khám phá
          </div>
          <ul className="space-y-2 text-auralis-muted">
            <li>
              <Link to="/" className="hover:text-black transition">
                Trang chủ
              </Link>
            </li>
            <li>
              <Link to="/khong-gian" className="hover:text-black transition">
                Không gian Spa
              </Link>
            </li>
            <li>
              <Link to="/chuyen-gia" className="hover:text-black transition">
                Đội ngũ Chuyên viên
              </Link>
            </li>
            <li>
              <Link to="/hoi-vien" className="hover:text-black transition">
                Đặc quyền Hội viên
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-2 space-y-3 text-sm">
          <div className="text-[11px] uppercase tracking-[0.08em] font-semibold text-auralis-outline">
            Liệu trình
          </div>
          <ul className="space-y-2 text-auralis-muted">
            <li>
              <Link to="/lieu-trinh/cham-soc-da-mat" className="hover:text-black transition">
                Chăm sóc da mặt
              </Link>
            </li>
            <li>
              <Link to="/lieu-trinh/massage-da-nong" className="hover:text-black transition">
                Massage đá nóng
              </Link>
            </li>
            <li>
              <Link to="/lieu-trinh/goi-dau-duong-sinh" className="hover:text-black transition">
                Gội đầu dưỡng sinh
              </Link>
            </li>
            <li>
              <Link to="/lieu-trinh/tay-te-bao-chet" className="hover:text-black transition">
                Tẩy tế bào chết
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-2 space-y-3 text-sm">
          <div className="text-[11px] uppercase tracking-[0.08em] font-semibold text-auralis-outline">
            Liên hệ
          </div>
          <ul className="space-y-2 text-auralis-muted text-[13px]">
            <li>128 Nguyễn Đình Chiểu, Q.3, TP.HCM</li>
            <li>Hotline: 0901 112 202</li>
            <li>09:00 – 21:30 mỗi ngày</li>
          </ul>
        </div>

        <div className="md:col-span-2 space-y-3 text-sm">
          <div className="text-[11px] uppercase tracking-[0.08em] font-semibold text-auralis-outline">
            Nội bộ
          </div>
          <ul className="space-y-2 text-auralis-muted">
            <li>
              <Link to="/quan-tri/dang-nhap" className="hover:text-black transition">
                Đăng nhập POS
              </Link>
            </li>
            <li>
              <Link to="/quan-tri/lich-hen" className="hover:text-black transition">
                Điều phối KTV
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-auralis-border/80">
        <div className="max-w-[1720px] mx-auto px-6 sm:px-10 lg:px-14 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-auralis-outline">
          <span>© {new Date().getFullYear()} Lumina Spa & Wellness. All rights reserved.</span>
          <span>Tích điểm hội viên tự động qua SĐT • 20.000đ = 1 điểm</span>
        </div>
      </div>
    </footer>
  );
}
