"use client";

import { ArrowLeft, Share2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { FavButton } from "@/components/ui/FavButton";
import { useToast } from "@/components/ui/Toast";
import type { Mode } from "@/content/site-content";
import { lastResults } from "@/lib/last-results";

type PropertyToolbarProps = {
  slug: string;
  address: string;
  suburbName: string;
  mode: Mode;
};

/** Breadcrumb, Back to results (the last search, filters included), Share and Save. */
export function PropertyToolbar({ slug, address, suburbName, mode }: PropertyToolbarProps) {
  const router = useRouter();
  const { show, toast } = useToast();
  const modeLabel = mode === "buy" ? "Buy" : "Rent";

  const share = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: `${address}, ${suburbName}`, url });
      } catch {
        // Closing the share sheet rejects; nothing to do.
      }
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
      show("Link copied");
    } catch {
      show("Couldn’t copy the link. Copy it from the address bar.");
    }
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-1.5 text-[12.5px] text-ink-3">
          <li>
            <Link href="/" className="hover:text-ink">
              Home
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li>
            <Link href={`/${mode}`} className="hover:text-ink">
              {modeLabel}
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li>
            <Link href={`/${mode}?suburb=${encodeURIComponent(suburbName)}`} className="hover:text-ink">
              {suburbName}
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li aria-current="page" className="text-ink-2">
            {address}
          </li>
        </ol>
      </nav>
      <div className="flex flex-wrap items-center gap-2">
        <Button
          href={`/${mode}`}
          variant="line"
          size="sm"
          onClick={(e) => {
            e.preventDefault();
            router.push(lastResults(mode));
          }}
        >
          <ArrowLeft aria-hidden className="size-4" strokeWidth={1.6} />
          <span>
            Back<span className="max-sm:hidden"> to results</span>
          </span>
        </Button>
        <Button variant="line" size="sm" onClick={share}>
          <Share2 aria-hidden className="size-4" strokeWidth={1.6} />
          Share
        </Button>
        <FavButton slug={slug} label={address} variant="line" />
      </div>
      {toast}
    </div>
  );
}
