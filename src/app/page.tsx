import { home, getCards, posts } from "@/lib/data";
import { Carousel } from "@/components/sites/buffme/Carousel";
import { ProductCard } from "@/components/sites/buffme/ProductCard";
import { MoreLink, NewsCard } from "@/components/sites/buffme/bits";
import { Benefits } from "@/components/sites/buffme/Footer";

const PRODUCT_SLIDE = "basis-[calc((100%-15px)/2)] lg:basis-[calc((100%-80px)/5)]";

function Title({ html }: { html: string }) {
  return <h2 className="box-title" dangerouslySetInnerHTML={{ __html: html.replace("d-none d-xl-inline", "hidden xl:inline") }} />;
}

export default function Home() {
  const { featured, skincare, sunscreen } = home;
  return (
    <>
      <section>
        <Carousel slide="basis-full" gap="gap-0" autoplay={5000} dots={false} arrowClass="bg-white/80 text-black hover:bg-white">
          {home.banners.map((b) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={b} src={b} alt="" className="block h-auto w-full" />
          ))}
        </Carousel>
      </section>

      <section className="py-[30px] lg:py-10">
        <div className="container-x">
          <Carousel slide="basis-[calc((100%-30px)/3)] lg:basis-[calc((100%-140px)/8)]" gap="gap-[15px] lg:gap-5" arrows={false}>
            {home.partners.map((p) => (
              <a key={p.href} href={p.href} className="flex aspect-video items-center justify-center overflow-hidden border border-line">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.image} alt="" className="size-full object-contain" />
              </a>
            ))}
          </Carousel>
        </div>
      </section>

      <section className="py-[30px] lg:py-10">
        <div className="container-x grid items-center gap-6 lg:grid-cols-[1fr_3fr]">
          <div>
            <h2 className="box-title mb-2 lg:text-[34px]!">{home.trending.title}</h2>
            <p>{home.trending.desc}</p>
          </div>
          <Carousel slide="basis-[calc((100%-25px)/3.5)] md:basis-[calc((100%-30px)/4)] lg:basis-[calc((100%-80px)/5)]" gap="gap-2.5 lg:gap-5" arrows={false}>
            {home.trending.items.map((c) => (
              <a key={c.title} href="/" className="flex flex-col items-center gap-2.5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={c.image} alt={c.title} className="aspect-square w-full rounded-full object-cover" />
                <span className="text-center text-[13px] font-bold uppercase text-black lg:text-base">{c.title}</span>
              </a>
            ))}
          </Carousel>
        </div>
      </section>

      <section className="bg-soft">
        <div className="container-x py-[30px] lg:py-10">
          <div className="mb-5 lg:px-3"><Title html={featured.title} /></div>
          <Carousel slide={PRODUCT_SLIDE} gap="gap-[15px] lg:gap-5" className="lg:px-3" arrowClass="bg-white/0 text-white hover:bg-black/30">
            {getCards(featured.productIds).map((p) => <ProductCard key={p.id} p={p} />)}
          </Carousel>
        </div>
      </section>

      <section className="py-[30px] lg:py-10">
        <div className="container-x grid gap-5 lg:grid-cols-4">
          {home.adsBanners.map((b) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={b} src={b} alt="" loading="lazy" className="h-auto w-full" />
          ))}
        </div>
      </section>

      <section className="py-[30px] lg:py-10">
        <div className="container-x">
          <div className="mb-5 flex items-center justify-between">
            <Title html={skincare.title} />
            {skincare.more && <MoreLink href={skincare.more} className="hidden lg:inline-flex" />}
          </div>
          <div className="grid grid-cols-2 gap-x-[15px] gap-y-5 lg:grid-cols-5 lg:gap-5">
            {getCards(skincare.productIds).map((p) => <ProductCard key={p.id} p={p} />)}
          </div>
          {skincare.more && <div className="mt-5 text-center lg:hidden"><MoreLink href={skincare.more} className="border border-line" /></div>}
        </div>
      </section>

      <section className="bg-cover bg-center py-[30px] lg:py-10" style={{ backgroundImage: `url('${sunscreen.background}')` }}>
        <div className="container-x">
          <div className="lg:ml-[40%]">
            <div className="mb-5 flex items-center justify-between gap-4">
              <Title html={sunscreen.title} />
              {sunscreen.more && <MoreLink href={sunscreen.more} className="hidden bg-transparent lg:inline-flex" />}
            </div>
            <Carousel slide="basis-[calc((100%-15px)/2)] lg:basis-[calc((100%-40px)/3)]" gap="gap-[15px] lg:gap-5" arrowClass="bg-black/20">
              {getCards(sunscreen.productIds).map((p) => <ProductCard key={p.id} p={p} />)}
            </Carousel>
          </div>
        </div>
      </section>

      <section className="py-[30px] lg:py-10">
        <div className="container-x">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="box-title">{home.newsTitle}</h2>
            <MoreLink href="/tin-tuc.html" />
          </div>
          <Carousel slide="basis-full md:basis-[calc((100%-20px)/2)] lg:basis-[calc((100%-40px)/3)]" gap="gap-5" arrowClass="top-[30%]">
            {home.newsSlugs.map((s) => <NewsCard key={s} p={posts[s]} heading="h4" />)}
          </Carousel>
        </div>
      </section>

      <Benefits />
    </>
  );
}
