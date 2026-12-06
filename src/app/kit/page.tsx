import type { Metadata } from "next";
import { Kit } from "./Kit";

export const metadata: Metadata = {
  title: "Component kit",
  robots: { index: false, follow: false },
};

export default function KitPage() {
  return <Kit />;
}
