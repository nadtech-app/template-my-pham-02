"use client";
import { useState } from "react";
import { Clock, Mail, MapPinned, Phone, Send } from "lucide-react";
import { site } from "@/lib/data";

const c = site.contact;

export function ContactView() {
  const [f, setF] = useState({ name: "", phone: "", email: "", message: "" });
  const [err, setErr] = useState("");
  const info = [
    { Icon: MapPinned, label: "Địa chỉ", body: <a href={`https://www.google.com/maps/search/?api=1&query=${c.lat}%2C${c.lng}`} target="_blank" rel="noopener">{c.address}</a> },
    { Icon: Phone, label: "Hotline (24/7)", body: <a href={`tel:${c.phone}`}>{c.phoneDisplay}</a> },
    { Icon: Mail, label: "Email", body: <a href={`mailto:${c.email}`}>{c.email}</a> },
    { Icon: Clock, label: "Thời gian làm việc", body: c.hours.map((h) => <span key={h} className="block">{h}</span>) },
  ];
  const send = () => {
    if (!f.name.trim() || !f.phone.trim() || !f.message.trim()) return setErr("Vui lòng nhập Họ tên, Số điện thoại và Nội dung.");
    const body = `Họ tên: ${f.name}\nĐiện thoại: ${f.phone}\nEmail: ${f.email}\n\n${f.message}`;
    window.location.assign(`mailto:${c.email}?subject=${encodeURIComponent("Liên hệ từ website BuffMe")}&body=${encodeURIComponent(body)}`);
  };
  return (
    <section className="py-[30px] lg:py-10">
      <div className="container-x">
        <h1 className="mb-8 text-center font-title text-[28px] font-bold text-black lg:text-[32px]">Liên hệ</h1>
        <div className="grid gap-6 lg:grid-cols-4">
          {info.map(({ Icon, label, body }) => (
            <div key={label} className="flex gap-4">
              <Icon className="size-7 shrink-0 text-brand" strokeWidth={1.5} />
              <div><label className="mb-1 block text-lg font-bold text-black">{label}</label><div className="text-sm">{body}</div></div>
            </div>
          ))}
        </div>
        <iframe
          title="Bản đồ"
          src={`https://maps.google.com/maps?q=${c.lat},${c.lng}&z=15&output=embed`}
          className="mt-10 h-[450px] w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
        <div className="mx-auto max-w-[800px] p-6 md:p-12">
          <p className="mb-2 text-center font-title text-[28px] font-bold text-black">Liên hệ với chúng tôi</p>
          <p className="mb-6 text-center text-sm">Nếu bạn có bất kỳ câu hỏi nào, vui lòng liên hệ với chúng tôi:</p>
          <div className="grid gap-4 md:grid-cols-2">
            <input className="form-input" maxLength={100} placeholder="Họ tên (*)" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
            <input className="form-input" maxLength={30} placeholder="Số điện thoại (*)" value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} />
          </div>
          <input className="form-input mt-4" type="email" maxLength={100} placeholder="Email..." value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} />
          <textarea className="form-input mt-4" rows={5} placeholder="Nội dung liên hệ (*)" value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} />
          {err && <p className="mt-2 text-sm text-sale">{err}</p>}
          <div className="mt-4 text-center">
            <button onClick={send} className="inline-flex items-center gap-1.5 bg-black px-4 py-2 text-sm font-medium uppercase text-white hover:bg-[#222]"><Send className="size-4" />Gửi ngay</button>
          </div>
        </div>
      </div>
    </section>
  );
}
