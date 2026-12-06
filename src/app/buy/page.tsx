import type { Metadata } from "next";
import { ListingsPage } from "@/components/listings/ListingsPage";
import { listingsPage } from "@/content/site-content";

export const metadata: Metadata = {
  title: "Homes for sale",
  description: listingsPage.buy.sub,
};

export default function Page() {
  return <ListingsPage mode="buy" />;
}
