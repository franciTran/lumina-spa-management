import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, ArrowUpRight, ChevronDown } from 'lucide-react';

const LIEU_TRINH_SUB = [
  { to: '/dich-vu', label: 'Tất cả liệu trình & Đặt lịch', desc: 'Xem toàn bộ bảng giá & tùy biến' },
  { to: '/lieu-trinh/cham-soc-da-mat', label: 'Chăm sóc da mặt', desc: 'OxyJet & phục hồi sinh học' },
  { to: '/lieu-trinh/massage-da-nong', label: 'Massage đá nóng', desc: 'Đá bazan & ấn huyệt thảo mộc' },
  { to: '/lieu-trinh/goi-dau-duong-sinh', label: 'Gội đầu dưỡng sinh', desc: 'Thảo mộc tươi & bấm huyệt đầu' },
  { to: '/lieu-trinh/tay-te-bao-chet', label: 'Tẩy tế bào chết', desc: 'Muối khoáng & ủ dưỡng toàn thân' },
];

export default function HeaderKhachHang() {
  const [moMenu, setMoMenu] = useState(false);
  const [moDropdown, setMoDropdown] = useState(false);

  const linkClass = ({ isActive }) =>
    `px-3.5 py-1.5 rounded-full text-[13px] font-medium transition-all duration-200 whitespace-nowrap ${
      isActive
        ? 'bg-black text-white'
        : 'text-auralis-muted hover:text-auralis-onSurface hover:bg-auralis-surfaceContainer'
    }`;

  return (
    <header className="sticky top-0 z-40 glass-header border-b border-auralis-border/80 w-full">
      <div className="max-w-[1720px] mx-auto px-6 sm:px-10 lg:px-14 h-[72px] flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-3 group shrink-0">
          <img
            src="/images/logo-lumina.svg"
            alt="Lumina Spa Logo"
            className="w-10 h-10 group-hover:scale-105 transition-transform"
          />
          <div className="leading-none">
            <div className="text-xl sm:text-2xl font-bold tracking-[-0.03em] text-black">
              LUMINA <span className="font-medium text-[#9C723B]">SPA</span>
            </div>
            <div className="hidden sm:block text-[10px] uppercase tracking-[0.22em] text-[#9C723B] font-semibold mt-0.5">
              Wellness & Beauty House
            </div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1 bg-white/85 px-1.5 py-1 rounded-full border border-auralis-border shadow-card">
          <NavLink to="/" end className={linkClass}>
            Trang chủ
          </NavLink>

          <div
            className="relative"
            onMouseEnter={() => setMoDropdown(true)}
            onMouseLeave={() => setMoDropdown(false)}
          >
            <button
              type="button"
              onClick={() => setMoDropdown((v) => !v)}
              className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full text-[13px] font-medium text-auralis-muted hover:text-auralis-onSurface hover:bg-auralis-surfaceContainer transition whitespace-nowrap"
            >
              <span>Liệu trình</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${moDropdown ? 'rotate-180' : ''}`} />
            </button>

            {moDropdown && (
              <div className="absolute left-0 top-full pt-2 w-72 z-50">
                <div className="bg-white/95 backdrop-blur-xl rounded-3xl border border-auralis-border shadow-luxe p-2 space-y-1">
                  {LIEU_TRINH_SUB.map((sub) => (
                    <Link
                      key={sub.to}
                      to={sub.to}
                      onClick={() => setMoDropdown(false)}
                      className="block px-4 py-2.5 rounded-2xl hover:bg-auralis-surfaceLow transition"
                    >
                      <div className="text-[13px] font-medium text-auralis-onSurface">{sub.label}</div>
                      <div className="text-[11px] text-auralis-outline">{sub.desc}</div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <NavLink to="/khong-gian" className={linkClass}>
            Không gian
          </NavLink>
          <NavLink to="/chuyen-gia" className={linkClass}>
            Chuyên viên
          </NavLink>
          <NavLink to="/hoi-vien" className={linkClass}>
            Hội viên
          </NavLink>
          <NavLink to="/tra-cuu-lich" className={linkClass}>
            Tra cứu lịch
          </NavLink>
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <Link
            to="/quan-tri/dang-nhap"
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-auralis-surfaceContainer hover:bg-auralis-surfaceHigh text-auralis-onSurface text-[13px] font-medium transition"
          >
            <span>Nhân viên / POS</span>
          </Link>
          <Link
            to="/dich-vu"
            className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-black hover:bg-auralis-primaryContainer text-white text-[13px] font-medium transition"
          >
            <span>Đặt lịch</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
          <button
            type="button"
            onClick={() => setMoMenu((v) => !v)}
            aria-label="Mở menu"
            className="lg:hidden w-9 h-9 rounded-full border border-auralis-border bg-white flex items-center justify-center text-auralis-onSurface"
          >
            {moMenu ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {moMenu && (
        <div className="lg:hidden border-t border-auralis-border bg-white/95 backdrop-blur-xl px-6 py-4 space-y-1.5 max-h-[80vh] overflow-y-auto">
          <NavLink to="/" end onClick={() => setMoMenu(false)} className="block px-4 py-2.5 rounded-2xl text-sm font-medium text-auralis-onSurface hover:bg-auralis-surfaceLow">
            Trang chủ
          </NavLink>
          <div className="px-4 pt-2 pb-1 text-[11px] uppercase tracking-wider font-semibold text-auralis-outline">
            Liệu trình chuyên biệt
          </div>
          {LIEU_TRINH_SUB.map((sub) => (
            <Link key={sub.to} to={sub.to} onClick={() => setMoMenu(false)} className="block px-4 py-2 rounded-2xl text-sm text-auralis-onSurface hover:bg-auralis-surfaceLow">
              {sub.label}
            </Link>
          ))}
          <NavLink to="/khong-gian" onClick={() => setMoMenu(false)} className="block px-4 py-2.5 rounded-2xl text-sm font-medium text-auralis-onSurface hover:bg-auralis-surfaceLow">
            Không gian
          </NavLink>
          <NavLink to="/chuyen-gia" onClick={() => setMoMenu(false)} className="block px-4 py-2.5 rounded-2xl text-sm font-medium text-auralis-onSurface hover:bg-auralis-surfaceLow">
            Chuyên viên
          </NavLink>
          <NavLink to="/hoi-vien" onClick={() => setMoMenu(false)} className="block px-4 py-2.5 rounded-2xl text-sm font-medium text-auralis-onSurface hover:bg-auralis-surfaceLow">
            Hội viên
          </NavLink>
          <NavLink to="/tra-cuu-lich" onClick={() => setMoMenu(false)} className="block px-4 py-2.5 rounded-2xl text-sm font-medium text-auralis-onSurface hover:bg-auralis-surfaceLow">
            Tra cứu lịch
          </NavLink>
          <Link to="/quan-tri/dang-nhap" onClick={() => setMoMenu(false)} className="block px-4 py-2.5 rounded-2xl text-sm font-medium text-auralis-muted hover:bg-auralis-surfaceLow">
            Cổng Nhân viên / POS
          </Link>
        </div>
      )}
    </header>
  );
}
