import { NavLink, Outlet, Link, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  CreditCard,
  CalendarClock,
  Sparkles,
  Package,
  Users,
  LogOut,
  ExternalLink,
} from 'lucide-react';
import { useAuth } from '../06. Trang_thai_chung/AuthContext';
import { NHAN_CHUC_VU } from '../01. Hinh_anh_tai_nguyen/dinhDang';

const MENU_QUAN_TRI = [
  { to: '/quan-tri', label: 'Tổng quan', icon: LayoutDashboard, roles: ['QuanLy'], end: true },
  { to: '/quan-tri/pos', label: 'Quầy Lễ tân POS', icon: CreditCard, roles: ['QuanLy', 'LeTan'] },
  {
    to: '/quan-tri/lich-hen',
    label: 'Lịch hẹn & KTV',
    icon: CalendarClock,
    roles: ['QuanLy', 'LeTan', 'KyThuatVien'],
  },
  { to: '/quan-tri/dich-vu', label: 'Quản lý Dịch vụ', icon: Sparkles, roles: ['QuanLy'] },
  { to: '/quan-tri/kho', label: 'Kho Mỹ phẩm & NCC', icon: Package, roles: ['QuanLy', 'Kho'] },
  { to: '/quan-tri/nhan-su-khach', label: 'Nhân sự & Hội viên', icon: Users, roles: ['QuanLy', 'LeTan'] },
];

export default function BoCucQuanTri() {
  const { nhanVien, dangXuat } = useAuth();
  const navigate = useNavigate();

  const xuLyDangXuat = () => {
    dangXuat();
    navigate('/quan-tri/dang-nhap');
  };

  const homNay = new Date().toLocaleDateString('vi-VN', {
    weekday: 'long',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });

  return (
    <div className="min-h-screen flex bg-auralis-bg text-auralis-onSurface">
      <aside className="w-64 bg-white border-r border-auralis-border flex flex-col shrink-0">
        <div className="p-6 border-b border-auralis-border">
          <div className="flex items-center gap-3">
            <img src="/images/logo-lumina.svg" alt="Lumina Spa Logo" className="w-8 h-8" />
            <div>
              <div className="font-semibold text-base tracking-[-0.02em] text-auralis-onSurface">
                Lumina Spa
              </div>
              <div className="text-[10px] uppercase tracking-[0.14em] text-auralis-outline font-medium">
                POS & Điều phối
              </div>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1.5">
          {MENU_QUAN_TRI.filter((m) => m.roles.includes(nhanVien?.chucVu)).map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-2.5 rounded-full text-[13px] font-medium transition ${
                    isActive
                      ? 'bg-black text-white shadow-card'
                      : 'text-auralis-muted hover:bg-auralis-surfaceLow hover:text-black'
                  }`
                }
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="p-4 border-t border-auralis-border space-y-3">
          <Link
            to="/dich-vu"
            className="flex items-center justify-center gap-2 w-full py-2.5 rounded-full bg-auralis-surfaceLow border border-auralis-border hover:border-black text-xs font-medium text-auralis-onSurface transition"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Xem trang Khách hàng</span>
          </Link>

          <div className="flex items-center justify-between gap-2 bg-auralis-surfaceLow border border-auralis-border rounded-2xl p-3">
            <div className="min-w-0">
              <div className="text-sm font-medium text-auralis-onSurface truncate">
                {nhanVien?.hoTen}
              </div>
              <div className="text-[11px] text-auralis-outline truncate flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                {NHAN_CHUC_VU[nhanVien?.chucVu] || nhanVien?.chucVu}
              </div>
            </div>
            <button
              type="button"
              onClick={xuLyDangXuat}
              title="Đăng xuất"
              className="p-2 rounded-full hover:bg-white text-auralis-muted hover:text-black transition"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      <div className="flex-1 min-w-0 flex flex-col">
        <header className="h-16 bg-white/80 backdrop-blur-xl border-b border-auralis-border px-6 lg:px-10 flex items-center justify-between shrink-0">
          <div className="text-xs text-auralis-outline capitalize">{homNay}</div>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-auralis-surfaceLow border border-auralis-border text-xs font-medium text-auralis-onSurface">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              {NHAN_CHUC_VU[nhanVien?.chucVu] || nhanVien?.chucVu}
            </span>
          </div>
        </header>

        <main className="flex-1 w-full p-6 lg:p-10">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
