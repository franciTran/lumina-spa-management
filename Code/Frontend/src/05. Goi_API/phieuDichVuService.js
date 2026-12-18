import axiosClient from './axiosClient';

export const phieuDichVuService = {
  datLichKhachHang: (payload) => axiosClient.post('/bookings', payload),
  traCuuCongKhai: (tuKhoa = '') =>
    axiosClient.get('/bookings/track', { params: { q: tuKhoa } }),
  taoPhieuTaiQuay: (payload) => axiosClient.post('/bookings/pos', payload),
  layDanhSachQuanTri: (params = {}) => axiosClient.get('/bookings', { params }),
  doiTrangThai: (maPhieu, payload) =>
    axiosClient.patch(`/bookings/${maPhieu}/status`, payload),
  layDanhGia: () => axiosClient.get('/bookings/reviews'),
  guiDanhGia: (maPhieu, payload) => axiosClient.post(`/bookings/${maPhieu}/review`, payload),
};
