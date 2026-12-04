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
          <h2 className="t-h3 text-ink">When you send a brief</h2>
          <p>Echobeam uses your name, email and project description to answer your enquiry and prepare a proposal at your request. You can also share your company, phone number, budget, timing and the services you need.</p>
          <h2 className="t-h3 text-ink">Who handles it</h2>
          <p>Our contact form uses Zoho Mail to deliver enquiries to the studio and Google Sheets to keep a record for follow-up. Our team reviews the brief and replies to you.</p>
          <p>We don’t sell your information or use it for unrelated marketing. We keep briefs only as long as needed to respond and manage any resulting project.</p>
          <h2 className="t-h3 text-ink">Your choices</h2>
          <p>You can ask to see, correct or delete your information. Contact Echobeam at <a href={`mailto:${site.contact.email}`} className="text-ink underline underline-offset-4">{site.contact.email}</a> or write to {site.contact.address.join(", ")}.</p>
          <p>You can also raise a complaint with the <a href="https://ndpc.gov.ng/" className="text-ink underline underline-offset-4">Nigeria Data Protection Commission</a>.</p>
        </div>
      </section>
    </>
  );
}
