import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Lock, User, ArrowLeft, ShieldCheck } from 'lucide-react';
import { useAuth } from '../06. Trang_thai_chung/AuthContext';
import { useToast } from '../06. Trang_thai_chung/ToastContext';

const CONG_VAI_TRO = {
  'quan-ly': {
    chucVu: 'QuanLy',
    tenCong: 'Quản lý',
    moTa: 'Báo cáo doanh thu, quản lý dịch vụ, kho & nhân sự',
    dichDen: '/quan-tri',
  },
  'le-tan': {
    chucVu: 'LeTan',
    tenCong: 'Lễ tân POS',
    moTa: 'Tạo phiếu tại quầy, thu tiền & tích điểm hội viên',
    dichDen: '/quan-tri/pos',
  },
  ktv: {
    chucVu: 'KyThuatVien',
    tenCong: 'Kỹ thuật viên (KTV)',
    moTa: 'Xem lịch hẹn được phân công & cập nhật tiến trình phòng',
    dichDen: '/quan-tri/lich-hen',
  },
  kho: {
    chucVu: 'Kho',
    tenCong: 'Thủ kho',
    moTa: 'Quản lý tồn kho mỹ phẩm, tinh dầu & nhà cung cấp',
    dichDen: '/quan-tri/kho',
  },
};

export default function TrangDangNhapNhanVien() {
  const { vaiTro } = useParams();
  const slugHopLe = vaiTro && CONG_VAI_TRO[vaiTro] ? vaiTro : 'quan-ly';
  const congHienTai = CONG_VAI_TRO[slugHopLe];

  const [tenDangNhap, setTenDangNhap] = useState('');
  const [matKhau, setMatKhau] = useState('');
  const [dangXuLy, setDangXuLy] = useState(false);

  const { dangNhap } = useAuth();
  const { hienThongBao } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    setTenDangNhap('');
    setMatKhau('');
  }, [slugHopLe]);

  const xuLyDangNhap = async (e) => {
    e.preventDefault();
    setDangXuLy(true);
    try {
      const nv = await dangNhap(tenDangNhap, matKhau, congHienTai.chucVu);
      hienThongBao(`Xin chào ${nv.hoTen}`);
      navigate(congHienTai.dichDen);
    } catch (err) {
      hienThongBao(err.message, 'error');
    } finally {
      setDangXuLy(false);
    }
  };

  return (
    <div className="min-h-screen bg-auralis-bg relative overflow-hidden flex items-center justify-center p-4">
      <div className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full orb-lavender blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 w-96 h-96 rounded-full orb-sky blur-3xl" />

      <div className="relative z-10 max-w-md w-full bg-white/95 glass-panel rounded-[28px] border border-auralis-border p-8 shadow-luxe space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/images/logo-lumina.svg" alt="Lumina Spa Logo" className="w-9 h-9" />
            <div>
              <div className="text-lg font-semibold tracking-[-0.02em] text-auralis-onSurface">
                Cổng {congHienTai.tenCong}
              </div>
              <div className="text-xs text-auralis-outline">Lumina Spa • Hệ thống nội bộ</div>
            </div>
          </div>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-auralis-surfaceLow border border-auralis-border text-xs font-medium text-auralis-muted hover:text-black transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Trang chủ
          </Link>
        </div>

        <div className="p-3.5 rounded-2xl bg-auralis-surfaceLow border border-auralis-border flex items-start gap-2.5 text-xs text-auralis-muted">
          <ShieldCheck className="w-4 h-4 text-black shrink-0 mt-0.5" />
          <span>
            {congHienTai.moTa}. Chỉ tài khoản thuộc vai trò <b>{congHienTai.tenCong}</b> mới được phép đăng nhập tại cổng này.
          </span>
        </div>

        <form onSubmit={xuLyDangNhap} autoComplete="off" className="space-y-4">
          <div>
            <label className="block text-[11px] uppercase tracking-[0.08em] font-semibold text-auralis-outline mb-1.5">
              Tên đăng nhập
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-auralis-outline absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                required
                autoComplete="off"
                placeholder={`Nhập tài khoản ${congHienTai.tenCong}...`}
                value={tenDangNhap}
                onChange={(e) => setTenDangNhap(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-auralis-border bg-auralis-surfaceLow text-sm focus:outline-none focus:border-black"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] uppercase tracking-[0.08em] font-semibold text-auralis-outline mb-1.5">
              Mật khẩu
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-auralis-outline absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                autoComplete="new-password"
                placeholder="Nhập mật khẩu..."
                value={matKhau}
                onChange={(e) => setMatKhau(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-auralis-border bg-auralis-surfaceLow text-sm focus:outline-none focus:border-black"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={dangXuLy}
            className="w-full py-3 rounded-full bg-black hover:bg-auralis-primaryContainer text-white text-sm font-medium transition"
          >
            {dangXuLy ? 'Đang xác thực...' : `Đăng nhập ${congHienTai.tenCong}`}
          </button>
        </form>

        <div className="pt-4 border-t border-auralis-border space-y-2.5">
          <div className="text-[11px] uppercase tracking-[0.08em] text-auralis-outline font-semibold">
            Chuyển cổng đăng nhập theo vai trò
          </div>
          <div className="grid grid-cols-2 gap-2">
            {Object.entries(CONG_VAI_TRO).map(([slug, item]) => {
              const dangChon = slug === slugHopLe;
              return (
                <Link
                  key={slug}
                  to={`/quan-tri/dang-nhap/${slug}`}
                  className={`px-3.5 py-2.5 rounded-xl border text-xs font-medium text-left transition ${
                    dangChon
                      ? 'bg-black text-white border-black'
                      : 'bg-auralis-surfaceLow border-auralis-border text-auralis-onSurface hover:border-black'
                  }`}
                >
                  {item.tenCong}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
