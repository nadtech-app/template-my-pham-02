import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cards, details, getCards, pages, posts } from "@/lib/data";
import { Breadcrumbs, NewsCard } from "@/components/sites/buffme/bits";
import { ProductListing } from "@/components/sites/buffme/ProductListing";
import { ProductView } from "@/components/sites/buffme/ProductView";
import { CartView } from "@/components/sites/buffme/CartView";
import { ContactView } from "@/components/sites/buffme/ContactView";

export const dynamicParams = false;

// Every source URL is "/<name>.html", so the segment keeps the ".html" suffix.
export function generateStaticParams() {
  return [...Object.keys(pages), ...Object.keys(details), ...Object.keys(posts).filter((s) => posts[s].html)].map((n) => ({ slug: `${n}.html` }));
}

const key = (slug: string) => decodeURIComponent(slug).replace(/\.html$/, "");

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const k = key((await params).slug);
  return { title: pages[k]?.title ?? details[k]?.name ?? posts[k]?.title };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const k = key((await params).slug);

  const product = details[k];
  if (product) {
    const card = cards.find((c) => c.slug === k)!;
    return (
      <>
        <Breadcrumbs items={product.breadcrumb} />
        <ProductView card={card} d={product} related={getCards(product.related)} />
      </>
    );
  }

  const post = posts[k];
  if (post?.html) {
    return (
      <>
        <Breadcrumbs items={post.breadcrumb!} />
        <section className="py-[30px] lg:py-10">
          <article className="container-x max-w-[1032px]">
            <h1 className="mb-5 text-center font-title text-[26px] font-bold leading-tight text-black lg:text-[32px]">{post.title}</h1>
            <div className="mb-5 flex flex-wrap justify-center gap-x-3 text-[13px]">
              <span className="font-semibold text-black">{post.category}</span>
              <span>Tác giả: <a href="/" className="text-black">BuffMe</a></span>
              <time dateTime={post.datetime}>{post.updated}</time>
            </div>
            <div className="detail-content" dangerouslySetInnerHTML={{ __html: post.html }} />
          </article>
        </section>
        {!!post.related?.length && (
          <section className="py-[30px] lg:py-10">
            <div className="container-x">
              <p className="mb-8 text-center font-title text-[28px] font-bold text-black">Bài viết liên quan</p>
              <div className="grid gap-x-5 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
                {post.related.map((s) => <NewsCard key={s} p={posts[s]} />)}
              </div>
            </div>
          </section>
        )}
      </>
    );
  }

  const page = pages[k];
  if (!page) notFound();
  return (
    <>
      <Breadcrumbs items={page.breadcrumb} />
      {page.type === "products" && <ProductListing title={page.title} items={getCards(page.productIds ?? [])} all={k === "san-pham"} />}
      {page.type === "news" && (
        <section className="py-[30px] lg:py-10">
          <div className="container-x">
            <h1 className="mb-8 text-center font-title text-[28px] font-bold text-black lg:text-[32px]">{page.title}</h1>
            <div className="grid gap-x-5 gap-y-12 md:grid-cols-2 xl:grid-cols-3">
              {page.posts!.map((s) => <NewsCard key={s} p={posts[s]} />)}
            </div>
          </div>
        </section>
      )}
      {page.type === "page" && (
        <section className="py-[30px] lg:py-10">
          <article className="container-x max-w-[1032px]">
            <h1 className="mb-5 text-center font-title text-[26px] font-bold leading-tight text-black lg:text-[32px]">{page.title}</h1>
            <div className="detail-content" dangerouslySetInnerHTML={{ __html: page.html! }} />
          </article>
        </section>
      )}
      {page.type === "contact" && <ContactView />}
      {page.type === "cart" && <CartView />}
    </>
  );
}
