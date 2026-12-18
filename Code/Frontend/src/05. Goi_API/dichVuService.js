import axiosClient from './axiosClient';

export const dichVuService = {
  layDichVuCongKhai: (params = {}) => axiosClient.get('/services', { params }),
};
