import { pageMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/PageHeader";
import { site } from "@/content/site";

export const metadata: Metadata = {
  ...pageMetadata({ path: "/privacy", title: "Privacy", description: "How Echobeam uses and stores the information you share in a project brief." }),
  robots: { index: false },
};

// Draft — have this reviewed before launch (NDPA 2023 applies to personal data in Nigeria).
export default function PrivacyPage() {
  return (
    <>
      <PageHeader lead="Your information," follow="handled with care." />
      <section className="relative z-10 pb-24 md:pb-36">
        <div className="container-x max-w-3xl space-y-6 text-muted t-body">
          <p>When you send us a brief through this website, we collect the details you enter — your name, email, phone number, company and project information — so we can reply to you and prepare a proposal.</p>
          <p>We don’t sell your information or use it for unrelated marketing. We keep briefs only as long as needed to respond and manage any resulting project.</p>
          <p>To ask what we hold about you, or to have it deleted, email <a className="text-ink underline decoration-accent decoration-2 underline-offset-4" href={`mailto:${site.contact.email}`}>{site.contact.email}</a>.</p>
        </div>
      </section>
    </>
  );
}
