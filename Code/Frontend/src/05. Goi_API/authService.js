import axiosClient from './axiosClient';

export const authService = {
  dangNhap: (tenDangNhap, matKhau, chucVuCong) =>
    axiosClient.post('/auth/login', { tenDangNhap, matKhau, chucVuCong }),
  layThongTin: () => axiosClient.get('/auth/me'),
};
