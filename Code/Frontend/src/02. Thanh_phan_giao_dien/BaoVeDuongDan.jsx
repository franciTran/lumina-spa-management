import { Navigate } from 'react-router-dom';
import { useAuth } from '../06. Trang_thai_chung/AuthContext';

export default function BaoVeDuongDan({ children, chucVuChoPhep = [] }) {
  const { nhanVien, dangTai } = useAuth();

  if (dangTai) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-spa-bg text-spa-muted">
        Đang kiểm tra phiên đăng nhập...
      </div>
    );
  }

  if (!nhanVien) {
    return <Navigate to="/quan-tri/dang-nhap" replace />;
  }

  if (chucVuChoPhep.length > 0 && !chucVuChoPhep.includes(nhanVien.chucVu)) {
    const macDinh =
      nhanVien.chucVu === 'Kho'
        ? '/quan-tri/kho'
        : nhanVien.chucVu === 'KyThuatVien'
        ? '/quan-tri/lich-hen'
        : nhanVien.chucVu === 'LeTan'
        ? '/quan-tri/pos'
        : '/quan-tri';
    return <Navigate to={macDinh} replace />;
  }

  return children;
}
