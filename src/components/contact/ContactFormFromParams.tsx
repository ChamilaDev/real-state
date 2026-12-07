"use client";

import { useSearchParams } from "next/navigation";
import { agents } from "@/content/site-content";
import { ContactForm, ENQUIRY_TYPES, type EnquiryType } from "./ContactForm";

const isType = (v: string | null): v is EnquiryType => v !== null && (ENQUIRY_TYPES as string[]).includes(v);

/**
 * Reads ?type= (preselects the chip), ?agent=<slug> (addresses the message) and ?project= (starts the message).
 * Unknown values are ignored. The key remounts the form when the query changes.
 */
export function ContactFormFromParams() {
  const params = useSearchParams();
  const type = params.get("type");
  const agent = agents.find((a) => a.slug === params.get("agent"));
  const project = params.get("project")?.slice(0, 80) || undefined;
  const initialType: EnquiryType = isType(type) ? type : agent?.team === "Leasing" ? "Renting" : agent || project ? "Buying" : "Selling";

  return <ContactForm key={params.toString()} initialType={initialType} agent={agent} project={project} />;
}
