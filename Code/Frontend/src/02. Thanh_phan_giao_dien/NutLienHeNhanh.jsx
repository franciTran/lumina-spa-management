import { useState } from 'react';
import { MessageCircle, Phone, X } from 'lucide-react';

export default function NutLienHeNhanh() {
  const [mo, setMo] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5 print:hidden">
      {mo && (
        <div className="w-72 bg-white/95 backdrop-blur-xl rounded-3xl border border-auralis-border shadow-luxe p-5 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs font-semibold text-black">Hỏi nhanh Lumina Spa</div>
              <div className="text-[11px] text-auralis-outline">Trả lời trực tiếp 09:00 – 21:30</div>
            </div>
            <button
              type="button"
              onClick={() => setMo(false)}
              className="w-7 h-7 rounded-full bg-auralis-surfaceLow flex items-center justify-center text-auralis-muted hover:text-black"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          <a
            href="https://zalo.me/0901112202"
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between w-full px-4 py-2.5 rounded-2xl bg-black text-white text-xs font-medium hover:bg-auralis-primaryContainer transition"
          >
            <span className="flex items-center gap-2">
              <MessageCircle className="w-4 h-4" />
              Nhắn Zalo tư vấn nhanh
            </span>
            <span>→</span>
          </a>

          <a
            href="tel:0901112202"
            className="flex items-center justify-between w-full px-4 py-2.5 rounded-2xl bg-auralis-surfaceLow border border-auralis-border text-auralis-onSurface text-xs font-medium hover:border-black transition"
          >
            <span className="flex items-center gap-2">
              <Phone className="w-4 h-4" />
              Gọi Hotline: 0901 112 202
            </span>
          </a>
        </div>
      )}

      <button
        type="button"
        onClick={() => setMo((v) => !v)}
        className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-black text-white text-xs font-medium shadow-luxe hover:bg-auralis-primaryContainer transition"
      >
        <MessageCircle className="w-4 h-4" />
        <span>Hỏi nhanh Zalo / Hotline</span>
      </button>
    </div>
  );
}
