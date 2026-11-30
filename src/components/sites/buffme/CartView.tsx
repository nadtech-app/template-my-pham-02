"use client";
import { useState } from "react";
import { Trash2 } from "lucide-react";
import { cards, money, productHref, site } from "@/lib/data";
import { useCart, writeCart } from "./cart";

export function CartView() {
  const lines = useCart();
  const [f, setF] = useState({ name: "", phone: "", note: "", address: "" });
  const [err, setErr] = useState("");
  const rows = lines.flatMap((l) => {
    const c = cards.find((x) => x.id === l.id);
    return c ? [{ ...l, c }] : [];
  });
  const total = rows.reduce((s, r) => s + (r.c.price ?? 0) * r.qty, 0);
  const setQty = (id: number, qty: number) => writeCart(lines.map((l) => (l.id === id ? { ...l, qty } : l)));

  const order = () => {
    if (!rows.length) return setErr("Giỏ hàng đang trống.");
    if (!f.name.trim() || !f.phone.trim() || !f.address.trim()) return setErr("Vui lòng nhập họ tên, điện thoại và địa chỉ.");
    const body = [
      `Họ tên: ${f.name}`, `Điện thoại: ${f.phone}`, `Địa chỉ: ${f.address}`, `Ghi chú: ${f.note}`, "",
      ...rows.map((r) => `- ${r.c.name} x${r.qty} = ${money((r.c.price ?? 0) * r.qty)}`), "", `Tổng cộng: ${money(total)}`,
    ].join("\n");
    window.location.assign(`mailto:${site.contact.email}?subject=${encodeURIComponent("Đơn hàng BuffMe")}&body=${encodeURIComponent(body)}`);
  };

  return (
    <section className="py-[30px] lg:py-10">
      <div className="container-x grid gap-8 xl:grid-cols-[7fr_5fr] xl:gap-12">
        <div>
          <h1 className="mb-5 font-title text-[28px] font-bold text-black lg:text-[32px]">Giỏ hàng của bạn</h1>
          <p className="mb-4">Có <b className="text-black">{rows.length}</b> sản phẩm trong giỏ hàng</p>
          <div className="border border-line">
            <div className="hidden grid-cols-[80px_1fr_120px_120px_40px] gap-3 bg-[#f5f5f5] p-3 text-sm font-semibold text-black md:grid">
              <span>Hình</span><span>Sản phẩm</span><span>Giá bán</span><span>Số lượng</span><span />
            </div>
            {rows.map((r) => (
              <div key={r.id} className="grid grid-cols-[64px_1fr_auto] items-center gap-3 border-t border-line p-3 md:grid-cols-[80px_1fr_120px_120px_40px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={r.c.image} alt="" className="aspect-square w-full object-cover" />
                <a href={productHref(r.c)} className="clamp-2 text-sm text-black">{r.c.name}</a>
                <span className="hidden text-sm font-semibold text-black md:block">{money(r.c.price)}</span>
                <div className="flex h-9 w-[110px] border border-[#dee2e6] max-md:col-start-2">
                  <button onClick={() => setQty(r.id, Math.max(1, r.qty - 1))} className="w-8">-</button>
                  <span className="grid flex-1 place-items-center text-sm text-black">{r.qty}</span>
                  <button onClick={() => setQty(r.id, r.qty + 1)} className="w-8">+</button>
                </div>
                <button aria-label="Xóa" onClick={() => setQty(r.id, 0)} className="max-md:col-start-3 max-md:row-start-1"><Trash2 className="size-4" /></button>
              </div>
            ))}
          </div>
          <div className="mt-4 space-y-2 text-sm">
            <p className="flex justify-between"><span>Tổng tiền (VND)</span><span className="text-black">{total.toLocaleString("en-US")}</span></p>
            <p className="flex justify-between"><span>Phí vận chuyển (VND)</span><span className="text-black">0</span></p>
            <p className="flex justify-between border-t border-line pt-2 text-base font-bold text-black"><span>TỔNG CỘNG (VND)</span><span>{total.toLocaleString("en-US")}</span></p>
          </div>
        </div>
        <div className="bg-[#f5f5f7] p-6">
          <p className="mb-4 font-title text-xl font-bold text-black">Thông tin liên hệ</p>
          <div className="grid gap-3 sm:grid-cols-2">
            <input className="form-input" placeholder="Họ tên (Bắt buộc)" maxLength={100} value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
            <input className="form-input" placeholder="Điện thoại (Bắt buộc)" maxLength={20} value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} />
          </div>
          <textarea className="form-input mt-3 resize-none" rows={2} maxLength={500} placeholder="Ghi chú (Không bắt buộc)" value={f.note} onChange={(e) => setF({ ...f, note: e.target.value })} />
          <p className="mb-4 mt-6 font-title text-xl font-bold text-black">Địa chỉ giao hàng</p>
          <input className="form-input" placeholder="Địa chỉ (Bắt buộc)" maxLength={300} value={f.address} onChange={(e) => setF({ ...f, address: e.target.value })} />
          {err && <p className="mt-3 text-sm text-sale">{err}</p>}
          <button onClick={order} className="mt-6 h-12 w-full bg-black font-semibold uppercase text-white hover:bg-[#222]">Đặt hàng</button>
        </div>
      </div>
    </section>
  );
}
