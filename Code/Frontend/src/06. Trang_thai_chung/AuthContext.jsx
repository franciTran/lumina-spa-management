import { createContext, useContext, useEffect, useState } from 'react';
import { authService } from '../05. Goi_API/authService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [nhanVien, setNhanVien] = useState(null);
  const [dangTai, setDangTai] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('lumina_spa_token');
    if (!token) {
      setDangTai(false);
      return;
    }
    authService
      .layThongTin()
      .then((res) => setNhanVien(res.data))
      .catch(() => {
        localStorage.removeItem('lumina_spa_token');
        setNhanVien(null);
      })
      .finally(() => setDangTai(false));
  }, []);

  const dangNhap = async (tenDangNhap, matKhau, chucVuCong) => {
    const res = await authService.dangNhap(tenDangNhap, matKhau, chucVuCong);
    localStorage.setItem('lumina_spa_token', res.data.token);
    setNhanVien(res.data.nhanVien);
    return res.data.nhanVien;
  };

  const dangXuat = () => {
    localStorage.removeItem('lumina_spa_token');
    setNhanVien(null);
  };

  return (
    <AuthContext.Provider value={{ nhanVien, dangTai, dangNhap, dangXuat }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
