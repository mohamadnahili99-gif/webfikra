import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPublishedMenu } from "@/lib/public-menu";
import RestaurantMenu from "@/app/components/RestaurantMenu";
import { clientUrl } from "@/lib/client-domain";

// Next.js cacheComponents: this published menu must load live restaurant data.
export const instant = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const menu = await getPublishedMenu(slug);
  if (!menu) return { title: "القائمة غير متاحة", robots: { index: false } };
  const r = menu.restaurant;
  const title = r.name + " | المنيو";
  const description = r.description || "تصفح قائمة الطعام والأسعار واطلب من " + r.name;
  const url = clientUrl(r.slug);
  const image = [r.cover_url, r.logo_url, ...menu.items.map(item => item.image_url)]
    .find(value => value?.startsWith("https://"));
  const images = image ? [{ url: image, alt: r.name }] : [];
  return {
    title: { absolute: title },
    description,
    applicationName: r.name,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: r.name, type: "website", locale: "ar_LB", images },
    twitter: { card: image ? "summary_large_image" : "summary", title, description, images: image ? [image] : [] },
    robots: { index: true, follow: true },
  };
}

export default async function RestaurantMenuPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const menu = await getPublishedMenu(slug);
  if (!menu) notFound();
  return <RestaurantMenu menu={menu} />;
}
