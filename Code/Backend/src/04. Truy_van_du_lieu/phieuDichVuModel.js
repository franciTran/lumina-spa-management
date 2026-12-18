const { query, withTransaction } = require('../01. Cau_hinh/db');

function taoMaHienThi() {
  const now = new Date();
  const yy = String(now.getFullYear()).slice(-2);
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  const rand = String(Math.floor(1000 + Math.random() * 9000));
  return `SPA${yy}${mm}${dd}-${rand}`;
}

function tinhHangThe(diem) {
  if (diem >= 150) return 'Vang';
  if (diem >= 60) return 'Bac';
  return 'Thuong';
}

async function taoPhieuDichVu({
  maLeTan = null,
  maKTV = null,
  maPhong = null,
  hinhThuc = 'TaiQuay',
  thoiGianHen = null,
  tenKhach = '',
  soDienThoai = '',
  diemSuDung = 0,
  phuongThucThanhToan = 'TienMat',
  daThanhToan = false,
  ghiChu = '',
  trangThaiKhoiTao = 'ChoXacNhan',
  items = [],
}) {
  return withTransaction(async (conn) => {
    let maKH = null;
    let diemHienTai = 0;

    if (soDienThoai && soDienThoai.trim()) {
      const sdt = soDienThoai.trim();
      const [khRows] = await conn.execute(
        'SELECT MaKH, DiemTichLuy FROM KhachHang WHERE SoDienThoai = ? FOR UPDATE',
        [sdt]
      );
      if (khRows.length > 0) {
        maKH = khRows[0].MaKH;
        diemHienTai = khRows[0].DiemTichLuy;
      } else {
        const [insKh] = await conn.execute(
          `INSERT INTO KhachHang (HoTen, SoDienThoai, DiemTichLuy, HangThe)
           VALUES (?, ?, 0, 'Thuong')`,
          [tenKhach?.trim() || 'Khách hàng mới', sdt]
        );
        maKH = insKh.insertId;
      }
    }

    let tamTinh = 0;
    const chiTietDaTinh = [];

    for (const item of items) {
      const [dvRows] = await conn.execute(
        `SELECT MaDV, DonGia, ThoiLuongMacDinh, PhuThu60Phut, PhuThu90Phut
         FROM DichVu WHERE MaDV = ? AND TrangThai = 1`,
        [item.maDV]
      );
      if (dvRows.length === 0) {
        throw new Error(`Dịch vụ mã ${item.maDV} không tồn tại hoặc đã ngừng phục vụ`);
      }
      const dv = dvRows[0];
      const thoiLuong = [45, 60, 90].includes(Number(item.thoiLuong))
        ? Number(item.thoiLuong)
        : dv.ThoiLuongMacDinh;
      const soLuong = Math.max(1, Number(item.soLuong || 1));

      let donGia = Number(dv.DonGia);
      if (dv.ThoiLuongMacDinh === 45) {
        if (thoiLuong === 60) donGia += Number(dv.PhuThu60Phut || 0);
        if (thoiLuong === 90) donGia += Number(dv.PhuThu90Phut || 0);
      } else if (dv.ThoiLuongMacDinh === 60 && thoiLuong === 90) {
        donGia += Number(dv.PhuThu90Phut || 0);
      }

      let tongCongThem = 0;
      const dsCongThem = [];
      for (const maCT of item.dsCongThem || []) {
        const [ctRows] = await conn.execute(
          'SELECT MaCongThem, GiaCongThem FROM DichVuCongThem WHERE MaCongThem = ? AND TrangThai = 1',
          [maCT]
        );
        if (ctRows.length > 0) {
          const giaCT = Number(ctRows[0].GiaCongThem);
          tongCongThem += giaCT;
          dsCongThem.push({ maCongThem: ctRows[0].MaCongThem, gia: giaCT });
        }
      }

      const thanhTien = (donGia + tongCongThem) * soLuong;
      tamTinh += thanhTien;

      chiTietDaTinh.push({
        maDV: dv.MaDV,
        thoiLuong,
        soLuong,
        lucTay: ['Nhe', 'Vua', 'Manh'].includes(item.lucTay) ? item.lucTay : 'Vua',
        tinhDau: item.tinhDau || 'Oải hương',
        donGia,
        thanhTien,
        ghiChuDichVu: item.ghiChuDichVu || null,
        dsCongThem,
      });
    }

    const diemDungThucTe = maKH
      ? Math.min(Math.max(0, Number(diemSuDung || 0)), diemHienTai, Math.floor(tamTinh / 1000))
      : 0;
    const tienGiamDiem = diemDungThucTe * 1000;
    const tongTien = Math.max(0, tamTinh - tienGiamDiem);
    const maHienThi = taoMaHienThi();

    const [insPhieu] = await conn.execute(
      `INSERT INTO LichHenPhieuDichVu
       (MaHienThi, MaLeTan, MaKTV, MaKH, MaPhong, HinhThuc, ThoiGianHen, TamTinh, DiemSuDung, TienGiamDiem, TongTien, TrangThai, GhiChu)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        maHienThi,
        maLeTan,
        maKTV || null,
        maKH,
        maPhong || null,
        hinhThuc,
        thoiGianHen || new Date(),
        tamTinh,
        diemDungThucTe,
        tienGiamDiem,
        tongTien,
        trangThaiKhoiTao,
        ghiChu || null,
      ]
    );
    const maPhieu = insPhieu.insertId;

    for (const ct of chiTietDaTinh) {
      const [insCT] = await conn.execute(
        `INSERT INTO ChiTietDichVu (MaPhieu, MaDV, ThoiLuong, SoLuong, LucTay, TinhDau, DonGia, ThanhTien, GhiChuDichVu)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [maPhieu, ct.maDV, ct.thoiLuong, ct.soLuong, ct.lucTay, ct.tinhDau, ct.donGia, ct.thanhTien, ct.ghiChuDichVu]
      );
      const maChiTiet = insCT.insertId;
      for (const addOn of ct.dsCongThem) {
        await conn.execute(
          `INSERT INTO ChiTietCongThem (MaChiTiet, MaCongThem, SoLuong, DonGiaCongThem)
           VALUES (?, ?, 1, ?)`,
          [maChiTiet, addOn.maCongThem, addOn.gia]
        );
      }
    }

    await conn.execute(
      `INSERT INTO ThanhToan (MaPhieu, PhuongThuc, SoTien, TrangThaiTT, NgayThanhToan)
       VALUES (?, ?, ?, ?, ?)`,
      [
        maPhieu,
        phuongThucThanhToan,
        tongTien,
        daThanhToan ? 'DaThanhToan' : 'ChuaThanhToan',
        daThanhToan ? new Date() : null,
      ]
    );

    if (maPhong && trangThaiKhoiTao === 'DangThucHien') {
      await conn.execute(`UPDATE PhongDichVu SET TrangThaiPhong = 'DangPhucVu' WHERE MaPhong = ?`, [maPhong]);
    }

    if (maKH) {
      const diemCongThem = daThanhToan ? Math.floor(tongTien / 20000) : 0;
      const diemMoi = Math.max(0, diemHienTai - diemDungThucTe + diemCongThem);
      await conn.execute('UPDATE KhachHang SET DiemTichLuy = ?, HangThe = ? WHERE MaKH = ?', [
        diemMoi,
        tinhHangThe(diemMoi),
        maKH,
      ]);
    }

    return { maPhieu, maHienThi, tamTinh, diemSuDung: diemDungThucTe, tienGiamDiem, tongTien };
  });
}

async function ganChiTietChoPhieu(danhSachPhieu) {
  if (!danhSachPhieu.length) return [];
  const ids = danhSachPhieu.map((p) => p.MaPhieu);
  const placeholders = ids.map(() => '?').join(',');

  const chiTiets = await query(
    `SELECT ct.MaChiTiet, ct.MaPhieu, ct.MaDV, dv.TenDV, ct.ThoiLuong, ct.SoLuong,
            ct.LucTay, ct.TinhDau, ct.DonGia, ct.ThanhTien, ct.GhiChuDichVu
     FROM ChiTietDichVu ct
     INNER JOIN DichVu dv ON dv.MaDV = ct.MaDV
     WHERE ct.MaPhieu IN (${placeholders})`,
    ids
  );

  const ctIds = chiTiets.map((c) => c.MaChiTiet);
  let congThems = [];
  if (ctIds.length) {
    const ctPlaceholders = ctIds.map(() => '?').join(',');
    congThems = await query(
      `SELECT ctc.MaChiTiet, ctc.MaCongThem, dct.TenCongThem, ctc.DonGiaCongThem
       FROM ChiTietCongThem ctc
       INNER JOIN DichVuCongThem dct ON dct.MaCongThem = ctc.MaCongThem
       WHERE ctc.MaChiTiet IN (${ctPlaceholders})`,
      ctIds
    );
  }

  return danhSachPhieu.map((p) => ({
    ...p,
    chiTiet: chiTiets
      .filter((c) => c.MaPhieu === p.MaPhieu)
      .map((c) => ({
        ...c,
        congThem: congThems.filter((a) => a.MaChiTiet === c.MaChiTiet),
      })),
  }));
}

async function layDanhSachPhieu({ trangThai = '', maKTV = null } = {}) {
  const dieuKien = [];
  const params = [];
  if (trangThai) {
    dieuKien.push('p.TrangThai = ?');
    params.push(trangThai);
  }
  if (maKTV) {
    dieuKien.push('p.MaKTV = ?');
    params.push(Number(maKTV));
  }
  const whereSql = dieuKien.length ? `WHERE ${dieuKien.join(' AND ')}` : '';
  const rows = await query(
    `SELECT p.MaPhieu, p.MaHienThi, p.HinhThuc, p.ThoiGianHen, p.TamTinh, p.DiemSuDung,
            p.TienGiamDiem, p.TongTien, p.TrangThai, p.GhiChu, p.NgayTao,
            kh.HoTen AS TenKhachHang, kh.SoDienThoai AS SdtKhachHang, kh.HangThe,
            ktv.MaNV AS MaKTV, ktv.HoTen AS TenKTV,
            ph.MaPhong, ph.TenPhong,
            tt.PhuongThuc, tt.TrangThaiTT
     FROM LichHenPhieuDichVu p
     LEFT JOIN KhachHang kh ON kh.MaKH = p.MaKH
     LEFT JOIN NhanVien ktv ON ktv.MaNV = p.MaKTV
     LEFT JOIN PhongDichVu ph ON ph.MaPhong = p.MaPhong
     LEFT JOIN ThanhToan tt ON tt.MaPhieu = p.MaPhieu
     ${whereSql}
     ORDER BY p.NgayTao DESC
     LIMIT 60`,
    params
  );
  return ganChiTietChoPhieu(rows);
}

async function traCuuPhieuCongKhai(tuKhoa = '') {
  const key = tuKhoa.trim();
  let rows;
  if (key) {
    rows = await query(
      `SELECT p.MaPhieu, p.MaHienThi, p.HinhThuc, p.ThoiGianHen, p.TongTien, p.TrangThai, p.NgayTao,
              kh.HoTen AS TenKhachHang, ktv.HoTen AS TenKTV, ph.TenPhong,
              dg.MaDanhGia, dg.SoSao AS SoSaoDanhGia, dg.NoiDung AS NoiDungDanhGia
       FROM LichHenPhieuDichVu p
       LEFT JOIN KhachHang kh ON kh.MaKH = p.MaKH
       LEFT JOIN NhanVien ktv ON ktv.MaNV = p.MaKTV
       LEFT JOIN PhongDichVu ph ON ph.MaPhong = p.MaPhong
       LEFT JOIN DanhGiaDichVu dg ON dg.MaPhieu = p.MaPhieu
       WHERE p.MaHienThi = ? OR kh.SoDienThoai = ?
       ORDER BY p.NgayTao DESC
       LIMIT 10`,
      [key, key]
    );
  } else {
    rows = await query(
      `SELECT p.MaPhieu, p.MaHienThi, p.HinhThuc, p.ThoiGianHen, p.TongTien, p.TrangThai, p.NgayTao,
              kh.HoTen AS TenKhachHang, ktv.HoTen AS TenKTV, ph.TenPhong
       FROM LichHenPhieuDichVu p
       LEFT JOIN KhachHang kh ON kh.MaKH = p.MaKH
       LEFT JOIN NhanVien ktv ON ktv.MaNV = p.MaKTV
       LEFT JOIN PhongDichVu ph ON ph.MaPhong = p.MaPhong
       WHERE p.TrangThai IN ('ChoXacNhan', 'DaCheckIn', 'DangThucHien', 'HoanThanh')
       ORDER BY p.NgayTao DESC
       LIMIT 12`
    );
  }
  return ganChiTietChoPhieu(rows);
}

async function capNhatTrangThaiPhieu(maPhieu, trangThaiMoi, { maKTV = null, maPhong = null } = {}) {
  return withTransaction(async (conn) => {
    const [rows] = await conn.execute(
      'SELECT MaPhieu, MaPhong, MaKH, TongTien, TrangThai FROM LichHenPhieuDichVu WHERE MaPhieu = ?',
      [maPhieu]
    );
    if (!rows.length) {
      throw new Error('Không tìm thấy phiếu dịch vụ');
    }
    const phieu = rows[0];
    const phongMoi = maPhong || phieu.MaPhong;

    await conn.execute(
      `UPDATE LichHenPhieuDichVu
       SET TrangThai = ?, MaKTV = COALESCE(?, MaKTV), MaPhong = COALESCE(?, MaPhong)
       WHERE MaPhieu = ?`,
      [trangThaiMoi, maKTV, maPhong, maPhieu]
    );

    if (phongMoi) {
      if (trangThaiMoi === 'DangThucHien') {
        await conn.execute(`UPDATE PhongDichVu SET TrangThaiPhong = 'DangPhucVu' WHERE MaPhong = ?`, [phongMoi]);
      } else if (trangThaiMoi === 'HoanThanh' || trangThaiMoi === 'DaHuy') {
        await conn.execute(`UPDATE PhongDichVu SET TrangThaiPhong = 'SanSang' WHERE MaPhong = ?`, [phongMoi]);
      }
    }

    if (trangThaiMoi === 'HoanThanh') {
      const [ttRows] = await conn.execute(
        'SELECT TrangThaiTT FROM ThanhToan WHERE MaPhieu = ?',
        [maPhieu]
      );
      if (ttRows.length && ttRows[0].TrangThaiTT !== 'DaThanhToan') {
        await conn.execute(
          `UPDATE ThanhToan SET TrangThaiTT = 'DaThanhToan', NgayThanhToan = NOW() WHERE MaPhieu = ?`,
          [maPhieu]
        );
        if (phieu.MaKH) {
          const diemCong = Math.floor(Number(phieu.TongTien) / 20000);
          if (diemCong > 0) {
            const [khRows] = await conn.execute(
              'SELECT DiemTichLuy FROM KhachHang WHERE MaKH = ? FOR UPDATE',
              [phieu.MaKH]
            );
            const diemMoi = (khRows[0]?.DiemTichLuy || 0) + diemCong;
            await conn.execute(
              'UPDATE KhachHang SET DiemTichLuy = ?, HangThe = ? WHERE MaKH = ?',
              [diemMoi, tinhHangThe(diemMoi), phieu.MaKH]
            );
          }
        }
      }
    }
  });
}

module.exports = {
  taoPhieuDichVu,
  layDanhSachPhieu,
  traCuuPhieuCongKhai,
  capNhatTrangThaiPhieu,
};
