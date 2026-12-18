import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";
import { PageHero } from "@/components/site/PageHero";
import { Faq } from "@/components/site/Faq";
import { ContactSection } from "@/components/site/ContactSection";
import { TradeList } from "@/components/site/TradeList";
import { SERVICES_FAQS } from "@/lib/site";
import wrench from "@/assets/tool-wrench.webp.asset.json";
import drill from "@/assets/tool-drill.webp.asset.json";

const TITLE = "All Home Repair Services in Ghaziabad | PLYFIX";
const DESCRIPTION =
  "Plumbers, electricians, carpenters and painters in Ghaziabad. Find the exact job you need, check the price, and book a verified PLYFIX expert.";

export const Route = createFileRoute("/services")({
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
        crumb="Services"
        lines={["All home", "repair", "services"]}
        text="Find the exact job you need, check the price, and book a verified expert for your home in Ghaziabad."
        word="SERVICES"
        tools={[wrench.url, drill.url]}
      />
      <TradeList />
      <Faq items={SERVICES_FAQS} />
      <ContactSection sourcePage="/services" />
    </PageShell>
  );
}
