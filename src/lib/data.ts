import siteJson from "@/data/site.json";
import homeJson from "@/data/home.json";
import pagesJson from "@/data/pages.json";
import postsJson from "@/data/posts.json";
import productsJson from "@/data/products.json";

export type Crumb = { title: string; href: string };
export type MenuItem = { title: string; href: string; children?: MenuItem[] };
export type Card = {
  id: number; slug: string; name: string; image: string; price: number | null; oldPrice: number | null;
  isNew: boolean; hot: boolean; discount: string | null; cloned: boolean; brand: string | null;
};
export type ProductDetail = {
  name: string; gallery: string[]; ratingCount: number; code: string; origin: string;
  summaryHtml: string; policy: string[]; html: string; breadcrumb: Crumb[]; related: number[];
};
export type Post = {
  slug: string; title: string; image: string; category: string; desc: string; date: string; datetime: string;
  updated?: string; html?: string; breadcrumb?: Crumb[]; related?: string[];
};
export type Page = {
  type: "products" | "news" | "contact" | "cart" | "page"; title: string; breadcrumb: Crumb[];
  productIds?: number[]; posts?: string[]; html?: string;
};

export const site = siteJson as typeof siteJson & { menu: MenuItem[]; sidebarCategories: MenuItem[] };
export const home = homeJson;
export const pages = pagesJson as Record<string, Page>;
export const posts = postsJson as Record<string, Post>;
export const cards = productsJson.cards as Card[];
export const details = productsJson.details as Record<string, ProductDetail>;

const byId = new Map(cards.map((c) => [c.id, c]));
export const getCards = (ids: number[]) => ids.map((id) => byId.get(id)).filter((c): c is Card => !!c);

// Products without a local detail page link to the local catalog.
export const productHref = (c: Card) =>
  c.cloned ? `/${c.slug}.html` : "/san-pham.html";

export const money = (n: number | null) => (n == null ? "" : `${n.toLocaleString("en-US")} đ`);
