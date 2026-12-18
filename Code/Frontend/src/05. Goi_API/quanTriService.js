import axiosClient from './axiosClient';

export const quanTriService = {
  layTongQuan: () => axiosClient.get('/admin/overview'),
  layDichVuQuanTri: () => axiosClient.get('/admin/services'),
  themDichVu: (payload) => axiosClient.post('/admin/services', payload),
  suaDichVu: (id, payload) => axiosClient.put(`/admin/services/${id}`, payload),
  doiTrangThaiDichVu: (id, trangThai) =>
    axiosClient.patch(`/admin/services/${id}/status`, { trangThai }),
  themCongThem: (payload) => axiosClient.post('/admin/addons', payload),

  layKho: () => axiosClient.get('/admin/inventory'),
  themNhaCungCap: (payload) => axiosClient.post('/admin/suppliers', payload),
  themMyPham: (payload) => axiosClient.post('/admin/inventory', payload),
  dieuChinhTonKho: (id, soLuongThayDoi) =>
    axiosClient.patch(`/admin/inventory/${id}/adjust`, { soLuongThayDoi }),

  layNhanSuKhach: (q = '') => axiosClient.get('/admin/people', { params: { q } }),
  traCuuKhachTheoSdt: (sdt) => axiosClient.get(`/admin/customers/lookup/${encodeURIComponent(sdt)}`),
  taoNhanVien: (payload) => axiosClient.post('/admin/staff', payload),
  doiTrangThaiNhanVien: (id, trangThai) =>
    axiosClient.patch(`/admin/staff/${id}/status`, { trangThai }),

  layPhong: () => axiosClient.get('/admin/rooms'),
  doiTrangThaiPhong: (id, trangThaiPhong) =>
    axiosClient.patch(`/admin/rooms/${id}/status`, { trangThaiPhong }),
};
