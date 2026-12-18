import { useEffect, useMemo, useState } from 'react';
import { AlertTriangle, Plus, Minus, Search, Package, CheckCircle2, Building2, Lock } from 'lucide-react';
import { quanTriService } from '../05. Goi_API/quanTriService';
import { useAuth } from '../06. Trang_thai_chung/AuthContext';
import { useToast } from '../06. Trang_thai_chung/ToastContext';

export default function TrangQuanLyKho() {
  const { nhanVien } = useAuth();
  const { hienThongBao } = useToast();
  const laThuKho = nhanVien?.chucVu === 'Kho';

  const [nhaCungCap, setNhaCungCap] = useState([]);
  const [myPham, setMyPham] = useState([]);
  const [tuKhoa, setTuKhoa] = useState('');
  const [chiXemSapHet, setChiXemSapHet] = useState(false);

  const [formSP, setFormSP] = useState({
    maNCC: '',
    tenSP: '',
    soLuongTon: 10,
    donViTinh: 'Chai',
    mucCanhBao: 5,
  });
  const [formNCC, setFormNCC] = useState({ tenNCC: '', soDienThoai: '', diaChi: '' });

  const taiDuLieu = () => {
    quanTriService
      .layKho()
      .then((res) => {
        setNhaCungCap(res.data?.nhaCungCap || []);
        setMyPham(res.data?.myPham || []);
        if (!formSP.maNCC && res.data?.nhaCungCap?.[0]) {
          setFormSP((p) => ({ ...p, maNCC: res.data.nhaCungCap[0].MaNCC }));
        }
      })
      .catch((err) => hienThongBao(err.message, 'error'));
  };

  useEffect(() => {
    taiDuLieu();
  }, []);

  const dieuChinh = async (maSP, delta) => {
    try {
      await quanTriService.dieuChinhTonKho(maSP, delta);
      hienThongBao(delta > 0 ? 'Đã nhập thêm kho' : 'Đã xuất kho sử dụng');
      taiDuLieu();
    } catch (err) {
      hienThongBao(err.message, 'error');
    }
  };

  const xuLyThemSP = async (e) => {
    e.preventDefault();
    try {
      await quanTriService.themMyPham({
        ...formSP,
        maNCC: Number(formSP.maNCC),
        soLuongTon: Number(formSP.soLuongTon),
        mucCanhBao: Number(formSP.mucCanhBao),
      });
      hienThongBao('Đã thêm mỹ phẩm/vật tư vào kho');
      setFormSP((p) => ({ ...p, tenSP: '' }));
      taiDuLieu();
    } catch (err) {
      hienThongBao(err.message, 'error');
    }
  };

  const xuLyThemNCC = async (e) => {
    e.preventDefault();
    try {
      await quanTriService.themNhaCungCap(formNCC);
      hienThongBao('Đã thêm nhà cung cấp mới');
      setFormNCC({ tenNCC: '', soDienThoai: '', diaChi: '' });
      taiDuLieu();
    } catch (err) {
      hienThongBao(err.message, 'error');
    }
  };

  const soSapHet = useMemo(
    () => myPham.filter((sp) => Number(sp.SoLuongTon) <= Number(sp.MucCanhBao)).length,
    [myPham]
  );

  const dsLoc = useMemo(() => {
    return myPham.filter((sp) => {
      const sapHet = Number(sp.SoLuongTon) <= Number(sp.MucCanhBao);
      const okSapHet = !chiXemSapHet || sapHet;
      const kw = tuKhoa.trim().toLowerCase();
      const okTu =
        !kw ||
        sp.TenSP.toLowerCase().includes(kw) ||
        (sp.TenNCC || '').toLowerCase().includes(kw);
      return okSapHet && okTu;
    });
  }, [myPham, chiXemSapHet, tuKhoa]);

  return (
    <div className="w-full space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="text-[11px] uppercase tracking-[0.14em] font-semibold text-auralis-outline">
            Quản lý vật tư tiêu hao
          </div>
          <h1 className="text-3xl font-medium text-auralis-onSurface mt-1">
            Kho Mỹ phẩm, Tinh dầu & Nhà cung cấp
          </h1>
        </div>
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-auralis-outline absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={tuKhoa}
            onChange={(e) => setTuKhoa(e.target.value)}
            placeholder="Tìm mỹ phẩm, nhà cung cấp..."
            className="w-full pl-11 pr-4 py-2.5 rounded-full border border-auralis-border bg-white text-sm focus:outline-none focus:border-black"
          />
        </div>
      </div>

      {!laThuKho && (
        <div className="p-4 rounded-2xl bg-auralis-surfaceLow border border-auralis-border flex items-center gap-3 text-xs text-auralis-muted">
          <Lock className="w-4 h-4 text-black shrink-0" />
          <span>
            Chế độ chỉ xem tồn kho: theo phân quyền hệ thống, chỉ tài khoản <b>Thủ kho</b> mới có quyền nhập/xuất kho và thêm vật tư/nhà cung cấp.
          </span>
        </div>
      )}

      {/* KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        <div className="bg-white rounded-3xl border border-auralis-border p-6 shadow-card flex items-center justify-between">
          <div>
            <div className="text-xs text-auralis-outline">Tổng mặt hàng</div>
            <div className="text-3xl font-semibold text-black mt-1">{myPham.length}</div>
          </div>
          <span className="w-10 h-10 rounded-full bg-auralis-surfaceLow flex items-center justify-center">
            <Package className="w-4 h-4 text-black" />
          </span>
        </div>

        <div className="bg-white rounded-3xl border border-auralis-border p-6 shadow-card flex items-center justify-between">
          <div>
            <div className="text-xs text-auralis-outline">Đang ổn định</div>
            <div className="text-3xl font-semibold text-black mt-1">
              {myPham.length - soSapHet}
            </div>
          </div>
          <span className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </span>
        </div>

        <div className="bg-white rounded-3xl border border-auralis-border p-6 shadow-card flex items-center justify-between">
          <div>
            <div className="text-xs text-auralis-outline">Sắp hết cần nhập</div>
            <div className="text-3xl font-semibold text-rose-600 mt-1">{soSapHet}</div>
          </div>
          <span className="w-10 h-10 rounded-full bg-rose-50 flex items-center justify-center">
            <AlertTriangle className="w-4 h-4 text-rose-600" />
          </span>
        </div>

        <div className="bg-white rounded-3xl border border-auralis-border p-6 shadow-card flex items-center justify-between">
          <div>
            <div className="text-xs text-auralis-outline">Nhà cung cấp</div>
            <div className="text-3xl font-semibold text-black mt-1">{nhaCungCap.length}</div>
          </div>
          <span className="w-10 h-10 rounded-full bg-auralis-surfaceLow flex items-center justify-center">
            <Building2 className="w-4 h-4 text-black" />
          </span>
        </div>
      </div>

      {/* Add Forms (Kho ONLY) */}
      {laThuKho && (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
          <form
            onSubmit={xuLyThemSP}
            className="xl:col-span-8 bg-white rounded-3xl border border-auralis-border p-6 shadow-card grid grid-cols-1 sm:grid-cols-12 gap-4 items-end"
          >
            <div className="sm:col-span-5">
              <label className="block text-[11px] uppercase tracking-wider font-semibold text-auralis-outline mb-1.5">
                Tên mỹ phẩm / vật tư *
              </label>
              <input
                type="text"
                required
                value={formSP.tenSP}
                onChange={(e) => setFormSP({ ...formSP, tenSP: e.target.value })}
                placeholder="VD: Tinh chất Serum B5..."
                className="w-full px-4 py-2.5 rounded-xl border border-auralis-border bg-auralis-surfaceLow text-sm focus:outline-none focus:border-black"
              />
            </div>
            <div className="sm:col-span-3">
              <label className="block text-[11px] uppercase tracking-wider font-semibold text-auralis-outline mb-1.5">
                Nhà cung cấp
              </label>
              <select
                value={formSP.maNCC}
                onChange={(e) => setFormSP({ ...formSP, maNCC: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-auralis-border bg-auralis-surfaceLow text-sm focus:outline-none focus:border-black"
              >
                {nhaCungCap.map((n) => (
                  <option key={n.MaNCC} value={n.MaNCC}>
                    {n.TenNCC}
                  </option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="block text-[11px] uppercase tracking-wider font-semibold text-auralis-outline mb-1.5">
                Đơn vị
              </label>
              <input
                type="text"
                required
                value={formSP.donViTinh}
                onChange={(e) => setFormSP({ ...formSP, donViTinh: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-auralis-border bg-auralis-surfaceLow text-sm focus:outline-none focus:border-black"
              />
            </div>
            <div className="sm:col-span-2">
              <button
                type="submit"
                className="w-full py-2.5 px-4 rounded-full bg-black hover:bg-auralis-primaryContainer text-white text-xs font-medium transition"
              >
                + Thêm vật tư
              </button>
            </div>
          </form>

          <form
            onSubmit={xuLyThemNCC}
            className="xl:col-span-4 bg-white rounded-3xl border border-auralis-border p-6 shadow-card grid grid-cols-1 sm:grid-cols-12 gap-3 items-end"
          >
            <div className="sm:col-span-6">
              <label className="block text-[11px] uppercase tracking-wider font-semibold text-auralis-outline mb-1.5">
                Thêm Nhà cung cấp *
              </label>
              <input
                type="text"
                required
                value={formNCC.tenNCC}
                onChange={(e) => setFormNCC({ ...formNCC, tenNCC: e.target.value })}
                placeholder="Tên NCC..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-auralis-border bg-auralis-surfaceLow text-sm focus:outline-none focus:border-black"
              />
            </div>
            <div className="sm:col-span-3">
              <label className="block text-[11px] uppercase tracking-wider font-semibold text-auralis-outline mb-1.5">
                SĐT
              </label>
              <input
                type="tel"
                value={formNCC.soDienThoai}
                onChange={(e) => setFormNCC({ ...formNCC, soDienThoai: e.target.value })}
                placeholder="090..."
                className="w-full px-3 py-2.5 rounded-xl border border-auralis-border bg-auralis-surfaceLow text-sm focus:outline-none focus:border-black"
              />
            </div>
            <div className="sm:col-span-3">
              <button
                type="submit"
                className="w-full py-2.5 px-3 rounded-full bg-auralis-surfaceContainer hover:bg-black hover:text-white text-black text-xs font-medium transition"
              >
                + NCC
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Filter + Table */}
      <div className="bg-white rounded-3xl border border-auralis-border overflow-hidden shadow-card">
        <div className="px-6 py-4 border-b border-auralis-border flex flex-wrap items-center justify-between gap-3">
          <div className="text-sm font-medium text-auralis-onSurface">
            Danh mục tồn kho ({dsLoc.length})
          </div>
          <button
            type="button"
            onClick={() => setChiXemSapHet((v) => !v)}
            className={`px-4 py-1.5 rounded-full text-xs font-medium border transition ${
              chiXemSapHet
                ? 'bg-black text-white border-black'
                : 'bg-auralis-surfaceLow text-auralis-muted border-auralis-border hover:border-black'
            }`}
          >
            {chiXemSapHet ? 'Đang lọc: Sắp hết' : 'Chỉ xem hàng sắp hết'}
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-auralis-surfaceLow text-[11px] uppercase tracking-wider text-auralis-outline">
              <tr>
                <th className="py-3.5 px-6">Mỹ phẩm / Vật tư</th>
                <th className="py-3.5 px-6">Nhà cung cấp</th>
                <th className="py-3.5 px-6">Tồn kho</th>
                <th className="py-3.5 px-6">Trạng thái</th>
                {laThuKho && <th className="py-3.5 px-6 text-right">Nhập / Xuất nhanh</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-auralis-border">
              {dsLoc.map((sp) => {
                const sapHet = Number(sp.SoLuongTon) <= Number(sp.MucCanhBao);
                return (
                  <tr key={sp.MaSP} className={sapHet ? 'bg-rose-50/40' : 'hover:bg-auralis-surfaceLow/50'}>
                    <td className="py-4 px-6 font-medium text-auralis-onSurface">{sp.TenSP}</td>
                    <td className="py-4 px-6 text-xs text-auralis-muted">{sp.TenNCC}</td>
                    <td className="py-4 px-6 font-semibold text-black">
                      {sp.SoLuongTon} {sp.DonViTinh}
                    </td>
                    <td className="py-4 px-6">
                      {sapHet ? (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-100 text-rose-700 text-xs font-medium">
                          <span className="w-1.5 h-1.5 rounded-full bg-rose-600" />
                          Sắp hết (&le; {sp.MucCanhBao})
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-medium">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                          Ổn định
                        </span>
                      )}
                    </td>
                    {laThuKho && (
                      <td className="py-4 px-6 text-right space-x-2 whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => dieuChinh(sp.MaSP, -1)}
                          className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full border border-auralis-border bg-white hover:border-black text-xs font-medium transition"
                        >
                          <Minus className="w-3 h-3" /> Xuất 1
                        </button>
                        <button
                          type="button"
                          onClick={() => dieuChinh(sp.MaSP, 5)}
                          className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-black hover:bg-auralis-primaryContainer text-white text-xs font-medium transition"
                        >
                          <Plus className="w-3 h-3" /> Nhập 5
                        </button>
                      </td>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
