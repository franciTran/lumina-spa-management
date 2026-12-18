import { useEffect, useState } from 'react';
import { Lock } from 'lucide-react';
import { quanTriService } from '../05. Goi_API/quanTriService';
import { NHAN_CHUC_VU, NHAN_HANG_THE } from '../01. Hinh_anh_tai_nguyen/dinhDang';
import { useAuth } from '../06. Trang_thai_chung/AuthContext';
import { useToast } from '../06. Trang_thai_chung/ToastContext';

export default function TrangQuanLyNhanSuKhach() {
  const { nhanVien: nguoiDung } = useAuth();
  const { hienThongBao } = useToast();
  const laQuanLy = nguoiDung?.chucVu === 'QuanLy';

  const [dsNhanVien, setDsNhanVien] = useState([]);
  const [dsKhachHang, setDsKhachHang] = useState([]);
  const [formNV, setFormNV] = useState({
    hoTen: '',
    soDienThoai: '',
    tenDangNhap: '',
    matKhau: '123456',
    chucVu: 'KyThuatVien',
    chuyenMon: '',
  });

  const taiDuLieu = () => {
    quanTriService
      .layNhanSuKhach()
      .then((res) => {
        setDsNhanVien(res.data?.nhanVien || []);
        setDsKhachHang(res.data?.khachHang || []);
      })
      .catch((err) => hienThongBao(err.message, 'error'));
  };

  useEffect(() => {
    taiDuLieu();
  }, []);

  const xuLyTaoNV = async (e) => {
    e.preventDefault();
    try {
      await quanTriService.taoNhanVien(formNV);
      hienThongBao('Đã thêm nhân viên mới');
      setFormNV({
        hoTen: '',
        soDienThoai: '',
        tenDangNhap: '',
        matKhau: '123456',
        chucVu: 'KyThuatVien',
        chuyenMon: '',
      });
      taiDuLieu();
    } catch (err) {
      hienThongBao(err.message, 'error');
    }
  };

  const doiTrangThaiNV = async (nv) => {
    try {
      await quanTriService.doiTrangThaiNhanVien(nv.MaNV, !nv.TrangThai);
      hienThongBao(nv.TrangThai ? `Đã khóa tài khoản ${nv.TenDangNhap}` : `Đã mở khóa ${nv.TenDangNhap}`);
      taiDuLieu();
    } catch (err) {
      hienThongBao(err.message, 'error');
    }
  };

  return (
    <div className="w-full space-y-8">
      <div>
        <div className="text-[11px] uppercase tracking-[0.14em] font-semibold text-auralis-outline">
          Nhân sự & Chăm sóc khách hàng
        </div>
        <h1 className="text-3xl font-medium text-auralis-onSurface mt-1">
          Nhân sự Spa & Hội viên Khách hàng
        </h1>
      </div>

      {laQuanLy ? (
        <form
          onSubmit={xuLyTaoNV}
          className="bg-white rounded-3xl border border-auralis-border p-6 shadow-card grid grid-cols-1 sm:grid-cols-6 gap-3 items-end"
        >
          <input
            type="text"
            required
            placeholder="Họ tên *"
            value={formNV.hoTen}
            onChange={(e) => setFormNV({ ...formNV, hoTen: e.target.value })}
            className="px-3.5 py-2.5 rounded-xl border border-auralis-border bg-auralis-surfaceLow text-sm focus:outline-none focus:border-black"
          />
          <input
            type="tel"
            required
            placeholder="SĐT *"
            value={formNV.soDienThoai}
            onChange={(e) => setFormNV({ ...formNV, soDienThoai: e.target.value })}
            className="px-3.5 py-2.5 rounded-xl border border-auralis-border bg-auralis-surfaceLow text-sm focus:outline-none focus:border-black"
          />
          <input
            type="text"
            required
            placeholder="Tên đăng nhập *"
            value={formNV.tenDangNhap}
            onChange={(e) => setFormNV({ ...formNV, tenDangNhap: e.target.value })}
            className="px-3.5 py-2.5 rounded-xl border border-auralis-border bg-auralis-surfaceLow text-sm focus:outline-none focus:border-black"
          />
          <select
            value={formNV.chucVu}
            onChange={(e) => setFormNV({ ...formNV, chucVu: e.target.value })}
            className="px-3.5 py-2.5 rounded-xl border border-auralis-border bg-auralis-surfaceLow text-sm focus:outline-none focus:border-black"
          >
            <option value="KyThuatVien">Kỹ thuật viên</option>
            <option value="LeTan">Lễ tân POS</option>
            <option value="Kho">Thủ kho</option>
            <option value="QuanLy">Quản lý</option>
          </select>
          <input
            type="text"
            placeholder="Chuyên môn..."
            value={formNV.chuyenMon}
            onChange={(e) => setFormNV({ ...formNV, chuyenMon: e.target.value })}
            className="px-3.5 py-2.5 rounded-xl border border-auralis-border bg-auralis-surfaceLow text-sm focus:outline-none focus:border-black"
          />
          <button
            type="submit"
            className="py-2.5 px-4 rounded-full bg-black hover:bg-auralis-primaryContainer text-white text-xs font-medium transition"
          >
            + Thêm nhân sự
          </button>
        </form>
      ) : (
        <div className="p-4 rounded-2xl bg-auralis-surfaceLow border border-auralis-border flex items-center gap-3 text-xs text-auralis-muted">
          <Lock className="w-4 h-4 text-black shrink-0" />
          <span>Chỉ tài khoản <b>Quản lý</b> mới có quyền thêm mới hoặc khóa/mở khóa tài khoản nhân viên.</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-3xl border border-auralis-border p-6 shadow-card space-y-4">
          <h2 className="text-lg font-medium text-auralis-onSurface">
            Đội ngũ Nhân sự ({dsNhanVien.length})
          </h2>
          <div className="space-y-2.5">
            {dsNhanVien.map((nv) => (
              <div
                key={nv.MaNV}
                className="p-4 rounded-2xl bg-auralis-surfaceLow border border-auralis-border flex items-center justify-between gap-3 text-xs"
              >
                <div>
                  <div className="font-medium text-auralis-onSurface text-sm">{nv.HoTen}</div>
                  <div className="text-auralis-outline mt-0.5">
                    @{nv.TenDangNhap} • {NHAN_CHUC_VU[nv.ChucVu] || nv.ChucVu}
                  </div>
                  {nv.ChuyenMon && <div className="text-auralis-onSurface mt-1">{nv.ChuyenMon}</div>}
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-medium ${
                      nv.TrangThai ? 'bg-emerald-50 text-emerald-700' : 'bg-gray-100 text-gray-500'
                    }`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${nv.TrangThai ? 'bg-emerald-500' : 'bg-gray-400'}`} />
                    {nv.TrangThai ? 'Hoạt động' : 'Đã khóa'}
                  </span>
                  {laQuanLy && nv.MaNV !== nguoiDung?.maNV && (
                    <button
                      type="button"
                      onClick={() => doiTrangThaiNV(nv)}
                      className="px-3 py-1 rounded-full border border-auralis-border bg-white hover:border-black text-xs font-medium transition"
                    >
                      {nv.TrangThai ? 'Khóa' : 'Mở'}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-3xl border border-auralis-border p-6 shadow-card space-y-4">
          <h2 className="text-lg font-medium text-auralis-onSurface">
            Hội viên & Tích điểm ({dsKhachHang.length})
          </h2>
          <div className="space-y-2.5">
            {dsKhachHang.map((kh) => (
              <div
                key={kh.MaKH}
                className="p-4 rounded-2xl bg-auralis-surfaceLow border border-auralis-border flex items-center justify-between text-xs"
              >
                <div>
                  <div className="font-medium text-auralis-onSurface text-sm">{kh.HoTen}</div>
                  <div className="text-auralis-outline mt-0.5">
                    {kh.SoDienThoai} • {NHAN_HANG_THE[kh.HangThe] || kh.HangThe}
                  </div>
                  {kh.GhiChuDa && <div className="text-auralis-muted mt-1">{kh.GhiChuDa}</div>}
                </div>
                <div className="text-right">
                  <div className="text-lg font-semibold text-black">{kh.DiemTichLuy}</div>
                  <div className="text-[11px] text-auralis-outline">điểm</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
