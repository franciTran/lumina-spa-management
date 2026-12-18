import { useEffect, useState } from 'react';
import { Plus, Power } from 'lucide-react';
import { quanTriService } from '../05. Goi_API/quanTriService';
import { dinhDangTien } from '../01. Hinh_anh_tai_nguyen/dinhDang';
import { useToast } from '../06. Trang_thai_chung/ToastContext';

export default function TrangQuanLyDichVu() {
  const { hienThongBao } = useToast();
  const [nhomDichVu, setNhomDichVu] = useState([]);
  const [dichVu, setDichVu] = useState([]);
  const [congThem, setCongThem] = useState([]);

  const [formDV, setFormDV] = useState({
    maNhom: '',
    tenDV: '',
    donGia: '',
    thoiLuongMacDinh: 45,
    moTa: '',
  });
  const [formCT, setFormCT] = useState({ tenCongThem: '', giaCongThem: '' });

  const taiDuLieu = () => {
    quanTriService
      .layDichVuQuanTri()
      .then((res) => {
        setNhomDichVu(res.data?.nhomDichVu || []);
        setDichVu(res.data?.dichVu || []);
        setCongThem(res.data?.congThem || []);
        if (!formDV.maNhom && res.data?.nhomDichVu?.[0]) {
          setFormDV((p) => ({ ...p, maNhom: res.data.nhomDichVu[0].MaNhom }));
        }
      })
      .catch((err) => hienThongBao(err.message, 'error'));
  };

  useEffect(() => {
    taiDuLieu();
  }, []);

  const xuLyThemDV = async (e) => {
    e.preventDefault();
    try {
      await quanTriService.themDichVu({
        ...formDV,
        maNhom: Number(formDV.maNhom),
        donGia: Number(formDV.donGia),
        thoiLuongMacDinh: Number(formDV.thoiLuongMacDinh),
      });
      hienThongBao('Đã thêm dịch vụ mới');
      setFormDV((p) => ({ ...p, tenDV: '', donGia: '', moTa: '' }));
      taiDuLieu();
    } catch (err) {
      hienThongBao(err.message, 'error');
    }
  };

  const xuLyThemCT = async (e) => {
    e.preventDefault();
    try {
      await quanTriService.themCongThem({
        tenCongThem: formCT.tenCongThem,
        giaCongThem: Number(formCT.giaCongThem),
      });
      hienThongBao('Đã thêm dịch vụ cộng thêm');
      setFormCT({ tenCongThem: '', giaCongThem: '' });
      taiDuLieu();
    } catch (err) {
      hienThongBao(err.message, 'error');
    }
  };

  const doiTrangThai = async (dv) => {
    try {
      await quanTriService.doiTrangThaiDichVu(dv.MaDV, !dv.TrangThai);
      hienThongBao('Đã cập nhật trạng thái dịch vụ');
      taiDuLieu();
    } catch (err) {
      hienThongBao(err.message, 'error');
    }
  };

  return (
    <div className="w-full space-y-8">
      <div>
        <div className="text-[11px] uppercase tracking-[0.14em] font-semibold text-auralis-outline">
          Danh mục liệu trình Spa
        </div>
        <h1 className="text-3xl font-medium text-auralis-onSurface mt-1">
          Quản lý Dịch vụ & Add-on
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <form
          onSubmit={xuLyThemDV}
          className="lg:col-span-2 bg-white rounded-3xl border border-auralis-border p-6 shadow-card space-y-4"
        >
          <h2 className="text-base font-medium text-auralis-onSurface">Thêm dịch vụ mới</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <select
              value={formDV.maNhom}
              onChange={(e) => setFormDV({ ...formDV, maNhom: e.target.value })}
              className="px-3.5 py-2.5 rounded-xl border border-auralis-border bg-auralis-surfaceLow text-sm focus:outline-none focus:border-black"
            >
              {nhomDichVu.map((n) => (
                <option key={n.MaNhom} value={n.MaNhom}>
                  {n.TenNhom}
                </option>
              ))}
            </select>
            <input
              type="text"
              required
              placeholder="Tên dịch vụ *"
              value={formDV.tenDV}
              onChange={(e) => setFormDV({ ...formDV, tenDV: e.target.value })}
              className="px-3.5 py-2.5 rounded-xl border border-auralis-border bg-auralis-surfaceLow text-sm focus:outline-none focus:border-black"
            />
            <input
              type="number"
              required
              placeholder="Đơn giá (VNĐ) *"
              value={formDV.donGia}
              onChange={(e) => setFormDV({ ...formDV, donGia: e.target.value })}
              className="px-3.5 py-2.5 rounded-xl border border-auralis-border bg-auralis-surfaceLow text-sm focus:outline-none focus:border-black"
            />
            <select
              value={formDV.thoiLuongMacDinh}
              onChange={(e) => setFormDV({ ...formDV, thoiLuongMacDinh: e.target.value })}
              className="px-3.5 py-2.5 rounded-xl border border-auralis-border bg-auralis-surfaceLow text-sm focus:outline-none focus:border-black"
            >
              <option value={45}>45 phút</option>
              <option value={60}>60 phút</option>
              <option value={90}>90 phút</option>
            </select>
          </div>
          <input
            type="text"
            placeholder="Mô tả ngắn liệu trình..."
            value={formDV.moTa}
            onChange={(e) => setFormDV({ ...formDV, moTa: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl border border-auralis-border bg-auralis-surfaceLow text-sm focus:outline-none focus:border-black"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-black text-white text-xs font-medium hover:bg-auralis-primaryContainer transition"
          >
            <Plus className="w-4 h-4" /> Thêm dịch vụ
          </button>
        </form>

        <form
          onSubmit={xuLyThemCT}
          className="bg-white rounded-3xl border border-auralis-border p-6 shadow-card space-y-3"
        >
          <h2 className="text-base font-medium text-auralis-onSurface">Thêm Add-on</h2>
          <input
            type="text"
            required
            placeholder="Tên dịch vụ cộng thêm *"
            value={formCT.tenCongThem}
            onChange={(e) => setFormCT({ ...formCT, tenCongThem: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl border border-auralis-border bg-auralis-surfaceLow text-sm focus:outline-none focus:border-black"
          />
          <input
            type="number"
            required
            placeholder="Giá cộng thêm (VNĐ) *"
            value={formCT.giaCongThem}
            onChange={(e) => setFormCT({ ...formCT, giaCongThem: e.target.value })}
            className="w-full px-3.5 py-2.5 rounded-xl border border-auralis-border bg-auralis-surfaceLow text-sm focus:outline-none focus:border-black"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-black text-white text-xs font-medium"
          >
            <Plus className="w-4 h-4" /> Thêm Add-on
          </button>
          <div className="pt-2 space-y-1.5 max-h-28 overflow-y-auto text-xs border-t border-auralis-border">
            {congThem.map((ct) => (
              <div key={ct.MaCongThem} className="flex justify-between text-auralis-muted">
                <span>{ct.TenCongThem}</span>
                <span className="font-semibold text-black">{dinhDangTien(ct.GiaCongThem)}</span>
              </div>
            ))}
          </div>
        </form>
      </div>

      <div className="bg-white rounded-3xl border border-auralis-border overflow-hidden shadow-card">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-auralis-surfaceLow text-[11px] uppercase tracking-wider text-auralis-outline">
              <tr>
                <th className="py-3.5 px-6">Dịch vụ</th>
                <th className="py-3.5 px-6">Nhóm</th>
                <th className="py-3.5 px-6">Thời lượng</th>
                <th className="py-3.5 px-6">Đơn giá</th>
                <th className="py-3.5 px-6">Trạng thái</th>
                <th className="py-3.5 px-6 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-auralis-border">
              {dichVu.map((dv) => (
                <tr key={dv.MaDV} className="hover:bg-auralis-surfaceLow/50">
                  <td className="py-4 px-6 font-medium text-auralis-onSurface">{dv.TenDV}</td>
                  <td className="py-4 px-6 text-xs text-auralis-muted">{dv.TenNhom}</td>
                  <td className="py-4 px-6 text-xs">{dv.ThoiLuongMacDinh} phút</td>
                  <td className="py-4 px-6 font-semibold text-black">{dinhDangTien(dv.DonGia)}</td>
                  <td className="py-4 px-6">
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${
                        dv.TrangThai ? 'bg-emerald-50 text-emerald-700' : 'bg-gray-100 text-gray-500'
                      }`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${dv.TrangThai ? 'bg-emerald-500' : 'bg-gray-400'}`} />
                      {dv.TrangThai ? 'Đang phục vụ' : 'Tạm ngưng'}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <button
                      type="button"
                      onClick={() => doiTrangThai(dv)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-auralis-border bg-white text-xs font-medium hover:border-black transition"
                    >
                      <Power className="w-3.5 h-3.5" /> {dv.TrangThai ? 'Tạm ngưng' : 'Mở lại'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
