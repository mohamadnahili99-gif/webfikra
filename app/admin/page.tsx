import type { Metadata } from "next";
import RestaurantPortal from "../../components/RestaurantPortal";

export const metadata: Metadata = {
  title: "إدارة WEBFIKRA الخاصة",
  description: "إدارة مواقع العملاء ونشرها.",
  robots: { index: false, follow: false },
};

export default function RestaurantPortalPage() {
  return <RestaurantPortal />;
}
