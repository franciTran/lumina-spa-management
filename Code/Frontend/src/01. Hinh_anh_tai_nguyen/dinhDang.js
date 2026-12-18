export function dinhDangTien(soTien) {
  return `${Number(soTien || 0).toLocaleString('vi-VN')}đ`;
}

export function dinhDangNgayGio(giaTri) {
  if (!giaTri) return '--';
  const d = new Date(giaTri);
  if (Number.isNaN(d.getTime())) return '--';
  return d.toLocaleString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export const NHAN_TRANG_THAI_PHIEU = {
  ChoXacNhan: { nhan: 'Chờ xác nhận', mau: 'bg-amber-100 text-amber-800 border-amber-200' },
  DaCheckIn: { nhan: 'Đã check-in', mau: 'bg-sky-100 text-sky-800 border-sky-200' },
  DangThucHien: { nhan: 'Đang thực hiện', mau: 'bg-emerald-100 text-emerald-800 border-emerald-200' },
  HoanThanh: { nhan: 'Hoàn thành', mau: 'bg-spa-surface text-spa-primary border-spa-border' },
  DaHuy: { nhan: 'Đã hủy', mau: 'bg-rose-100 text-rose-700 border-rose-200' },
};

export const NHAN_CHUC_VU = {
  QuanLy: 'Quản lý',
  LeTan: 'Lễ tân / Thu ngân',
  KyThuatVien: 'Kỹ thuật viên',
  Kho: 'Thủ kho mỹ phẩm',
};

export const NHAN_LUC_TAY = {
  Nhe: 'Nhẹ nhàng',
  Vua: 'Vừa phải',
  Manh: 'Chuyên sâu (Mạnh)',
};

export const NHAN_HANG_THE = {
  Thuong: 'Thành viên',
  Bac: 'Hạng Bạc',
  Vang: 'Hạng Vàng VIP',
};
