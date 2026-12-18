import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";
import { PageHero } from "@/components/site/PageHero";
import { Faq } from "@/components/site/Faq";
import { ContactSection } from "@/components/site/ContactSection";
import { CONTACT, CONTACT_FAQS } from "@/lib/site";
import pliers from "@/assets/tool-pliers.webp.asset.json";
import screwdriver from "@/assets/tool-screwdriver.webp.asset.json";

const TITLE = "Contact PLYFIX | Plumber & Home Repair in Ghaziabad";
const DESCRIPTION =
  "Call, WhatsApp or send PLYFIX a query about your home repair in Ghaziabad. Phone +91 8979542600, Kavi Nagar, Ghaziabad.";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <PageShell>
      <PageHero
        crumb="Contact Us"
        lines={CONTACT.headline}
        text={CONTACT.lead}
        word="CONTACT"
        tools={[pliers.url, screwdriver.url]}
      />
      <ContactSection sourcePage="/contact" />
      <Faq items={CONTACT_FAQS} />
    </PageShell>
  );
}
