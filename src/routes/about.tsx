import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";
import { PageHero } from "@/components/site/PageHero";
import { Faq } from "@/components/site/Faq";
import { ContactSection } from "@/components/site/ContactSection";
import { AboutStory } from "@/components/site/AboutStory";
import { ABOUT, ABOUT_FAQS } from "@/lib/site";
import hammer from "@/assets/tool-hammer.webp.asset.json";
import tape from "@/assets/tool-tape.webp.asset.json";

const TITLE = "About PLYFIX | Home Repair Company in Ghaziabad";
const DESCRIPTION =
  "PLYFIX is a neighbourhood home-repair service from Kavi Nagar, Ghaziabad: verified partners, listed prices and one accountable team for every job.";

export const Route = createFileRoute("/about")({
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
        crumb="About Us"
        lines={ABOUT.headline}
        text={ABOUT.lead}
        word="ABOUT PLYFIX"
        tools={[hammer.url, tape.url]}
      />
      <AboutStory />
      <Faq items={ABOUT_FAQS} />
      <ContactSection sourcePage="/about" />
    </PageShell>
  );
}
