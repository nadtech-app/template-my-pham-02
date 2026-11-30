import { CircleCheckBig, FileCheck, Mail, MapPin, Phone, RotateCw, ShieldCheck, Truck } from "lucide-react";
import { site } from "@/lib/data";

const c = site.contact;
const LINKS: Record<string, string> = { "Giới thiệu": "/gioi-thieu-194c.html", "Liên hệ": "/lien-he.html" };
const mapUrl = `https://www.google.com/maps/search/?api=1&query=${c.lat}%2C${c.lng}`;

export function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M14 8V6.2c0-.8.2-1.2 1.4-1.2H17V2h-2.6C11.3 2 10 3.6 10 6.1V8H8v3h2v11h4V11h2.7l.3-3h-3z" />
    </svg>
  );
}

const ICONS = [Truck, FileCheck, RotateCw, ShieldCheck];

export function Benefits() {
  return (
    <section className="py-[30px] lg:py-10">
      <div className="container-x grid grid-cols-2 gap-y-4 xl:grid-cols-4">
        {site.benefits.map((b, i) => {
          const Icon = ICONS[i] ?? CircleCheckBig;
          return (
            <div key={b} className="flex flex-col items-center gap-2.5 py-2.5 text-center">
              <Icon className="size-12 text-brand" strokeWidth={1.5} />
              <h4 className="text-base font-medium text-black lg:text-[22px]">{b}</h4>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function Footer() {
  const f = site.footer;
  return (
    <footer className="bg-[#f8f8f8] pt-[60px] text-[#333]">
      <div className="container-x grid gap-8 md:grid-cols-3 xl:grid-cols-[2fr_1fr_1fr_2fr]">
        <div className="md:col-span-2 xl:col-span-1">
          <p className="mb-5 font-title text-lg font-bold uppercase">{f.company}</p>
          <p className="mb-3">{f.registration.map((r) => <span key={r} className="block">{r}</span>)}</p>
          <address className="mb-3 flex items-start gap-2 not-italic">
            <MapPin className="mt-0.5 size-4 shrink-0" />
            <a href={mapUrl} target="_blank" rel="noopener">Địa chỉ: {c.address}</a>
          </address>
          <p className="mb-3 flex items-center gap-2"><Phone className="size-4" />Hotline: <a href={`tel:${c.phone}`} className="font-bold">{c.phoneDisplay}</a></p>
          <p className="flex items-center gap-2"><Mail className="size-4" />Email: <a href={`mailto:${c.email}`} className="font-bold">{c.email}</a></p>
        </div>
        {f.columns.map((col, i) => (
          <div key={col.title}>
            <p className="mb-5 font-title text-lg font-bold uppercase">{col.title}</p>
            <ul className="space-y-2.5">
              {col.links.map((l) => (
                <li key={l}><a href={LINKS[l] ?? (i === 1 ? "/san-pham.html" : "/lien-he.html")} className="hover:text-brand">{l}</a></li>
              ))}
            </ul>
          </div>
        ))}
        <div>
          <p className="mb-5 font-title text-lg font-bold uppercase">{f.socialTitle}</p>
          <ul className="mb-5 flex gap-2.5">
            <li><a href={c.facebook} target="_blank" rel="noopener" title="Facebook" className="grid size-10 place-items-center rounded-full border border-[#ddd] bg-white hover:bg-black hover:text-white"><FacebookIcon className="size-4" /></a></li>
            <li><a href={c.zalo} target="_blank" rel="noopener" title="Zalo" className="grid size-10 place-items-center rounded-full border border-[#ddd] bg-white text-[11px] font-bold hover:bg-black hover:text-white">Zalo</a></li>
          </ul>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={f.bctImage} alt="Thông báo Website với Bộ Công Thương" className="h-[50px] w-auto" />
        </div>
      </div>
      <div className="mt-10 py-5 text-center text-[13px]">
        <div className="container-x flex flex-col items-center justify-center gap-1 sm:flex-row sm:gap-3">
          <span>{f.copyright}</span>
          <span className="hidden sm:inline">·</span>
          <a href="https://nadtech.app/" target="_blank" rel="noopener" className="font-semibold hover:text-brand">Design &amp; development by NAD</a> {" · "}<a href="https://maps.app.goo.gl/nGjwQy53cUoebNkU9">Google Maps</a>
        </div>
      </div>
    </footer>
  );
}

export function FloatingContact() {
  return (
    <>
      <a href={c.zalo} target="_blank" rel="noopener" title="Zalo" className="fixed bottom-[70px] left-4 lg:bottom-[90px] z-30 grid size-12 place-items-center rounded-full border-2 border-[#0068ff] bg-white text-xs font-bold text-[#0068ff] shadow-lg">
        Zalo
      </a>
      <a href={`tel:${c.phone}`} className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-center gap-2 lg:inset-x-auto lg:bottom-4 lg:left-2 lg:rounded-full bg-[#c4161c] py-1.5 pl-1.5 pr-5 text-white shadow-lg ring-4 ring-[#c4161c]/20">
        <span className="grid size-9 place-items-center rounded-full bg-white text-[#c4161c]"><Phone className="size-5" /></span>
        <span className="leading-tight"><span className="block text-[10px]">Tư vấn bán hàng</span><span className="text-base font-bold">{c.phoneDisplay}</span></span>
      </a>
    </>
  );
}
