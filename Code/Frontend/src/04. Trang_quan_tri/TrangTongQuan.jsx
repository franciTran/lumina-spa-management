import { useEffect, useState } from 'react';
import { Wallet, CalendarCheck, Sparkles, AlertTriangle, TrendingUp } from 'lucide-react';
import { quanTriService } from '../05. Goi_API/quanTriService';
import { dinhDangTien } from '../01. Hinh_anh_tai_nguyen/dinhDang';

export default function TrangTongQuan() {
  const [data, setData] = useState(null);

  useEffect(() => {
    quanTriService
      .layTongQuan()
      .then((res) => setData(res.data))
      .catch(() => {});
  }, []);

  if (!data) {
    return (
      <div className="py-16 text-center text-sm text-auralis-muted">
        Đang tải báo cáo tổng quan...
      </div>
    );
  }

  const cards = [
    {
      label: 'Doanh thu hôm nay',
      value: dinhDangTien(data.doanhThuHomNay),
      sub: `${data.soPhieuHomNay} phiếu dịch vụ`,
      icon: Wallet,
      dot: 'bg-emerald-500',
    },
    {
      label: 'Lịch chờ / Đã check-in',
      value: data.lichChoPhucVu,
      sub: 'Khách sắp vào phòng',
      icon: CalendarCheck,
      dot: 'bg-amber-500',
    },
    {
      label: 'Đang phục vụ tại phòng',
      value: data.dangThucHien,
      sub: 'KTV đang thực hiện',
      icon: Sparkles,
      dot: 'bg-sky-500',
    },
    {
      label: 'Mỹ phẩm sắp hết kho',
      value: data.soSanPhamSapHet,
      sub: 'Cần nhập bổ sung',
      icon: AlertTriangle,
      dot: 'bg-rose-500',
    },
  ];

  const maxDoanhThuNgay = Math.max(
    1,
    ...(data.doanhThu7Ngay || []).map((r) => Number(r.doanhThu || 0))
  );
  const maxTopDV = Math.max(
    1,
    ...(data.topDichVu || []).map((d) => Number(d.doanhThu || 0))
  );

  return (
    <div className="w-full space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="text-[11px] uppercase tracking-[0.14em] font-semibold text-auralis-outline">
            Dashboard điều hành
          </div>
          <h1 className="text-3xl font-medium text-auralis-onSurface mt-1">
            Tổng quan Hoạt động Spa
          </h1>
        </div>
        <div className="text-xs text-auralis-outline">
          Dữ liệu thời gian thực từ MySQL QuanLySpaDB
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {cards.map((c) => {
          const Icon = c.icon;
          return (
            <div
              key={c.label}
              className="bg-white rounded-3xl border border-auralis-border p-6 shadow-card flex flex-col justify-between gap-4"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-xs font-medium text-auralis-muted">
                  <span className={`w-2 h-2 rounded-full ${c.dot}`} />
                  {c.label}
                </span>
                <span className="w-9 h-9 rounded-full bg-auralis-surfaceLow border border-auralis-border flex items-center justify-center text-black">
                  <Icon className="w-4 h-4" />
                </span>
              </div>
              <div>
                <div className="text-3xl font-semibold tracking-tight text-black">{c.value}</div>
                <div className="text-xs text-auralis-outline mt-1">{c.sub}</div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        {/* Bar chart 7 days */}
        <div className="xl:col-span-7 bg-white rounded-3xl border border-auralis-border p-7 shadow-card flex flex-col justify-between gap-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-medium text-auralis-onSurface">
                Doanh thu 7 ngày gần nhất
              </h2>
              <p className="text-xs text-auralis-outline mt-0.5">
                So sánh doanh thu theo từng ngày phục vụ
              </p>
            </div>
            <span className="w-9 h-9 rounded-full bg-auralis-surfaceLow border border-auralis-border flex items-center justify-center">
              <TrendingUp className="w-4 h-4 text-black" />
            </span>
          </div>

          {!data.doanhThu7Ngay?.length ? (
            <div className="py-16 text-center text-xs text-auralis-muted">
              Chưa có dữ liệu doanh thu
            </div>
          ) : (
            <div className="space-y-4">
              {data.doanhThu7Ngay.map((row) => {
                const pct = Math.max(6, Math.round((Number(row.doanhThu || 0) / maxDoanhThuNgay) * 100));
                return (
                  <div key={row.ngay} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-auralis-onSurface">
                        {new Date(row.ngay).toLocaleDateString('vi-VN')} • {row.soPhieu} phiếu
                      </span>
                      <span className="font-semibold text-black">
                        {dinhDangTien(row.doanhThu)}
                      </span>
                    </div>
                    <div className="w-full h-3 rounded-full bg-auralis-surfaceLow overflow-hidden">
                      <div
                        className="h-full rounded-full bg-black transition-all duration-500"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Top services */}
        <div className="xl:col-span-5 bg-white rounded-3xl border border-auralis-border p-7 shadow-card space-y-5">
          <div>
            <h2 className="text-lg font-medium text-auralis-onSurface">
              Top liệu trình đặt nhiều nhất
            </h2>
            <p className="text-xs text-auralis-outline mt-0.5">
              Xếp hạng theo số lượt thực hiện & doanh thu
            </p>
          </div>

          <div className="space-y-3.5">
            {data.topDichVu?.map((dv, idx) => {
              const pct = Math.max(10, Math.round((Number(dv.doanhThu || 0) / maxTopDV) * 100));
              return (
                <div
                  key={dv.MaDV}
                  className="p-4 rounded-2xl bg-auralis-surfaceLow border border-auralis-border space-y-2"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-7 h-7 rounded-full bg-black text-white text-xs font-semibold flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <div className="min-w-0">
                        <div className="text-sm font-medium text-auralis-onSurface truncate">
                          {dv.TenDV}
                        </div>
                        <div className="text-xs text-auralis-outline">{dv.soLuot} lượt thực hiện</div>
                      </div>
                    </div>
                    <div className="text-sm font-semibold text-black shrink-0">
                      {dinhDangTien(dv.doanhThu)}
                    </div>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-white overflow-hidden">
                    <div className="h-full rounded-full bg-black/80" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
