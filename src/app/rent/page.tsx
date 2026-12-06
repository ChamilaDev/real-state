import type { Metadata } from "next";
import { ListingsPage } from "@/components/listings/ListingsPage";
import { listingsPage } from "@/content/site-content";

export const metadata: Metadata = {
  title: "Homes for rent",
  description: listingsPage.rent.sub,
};

export default function Page() {
  return <ListingsPage mode="rent" />;
}
