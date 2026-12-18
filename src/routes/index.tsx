import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { SmoothScroll } from "@/components/site/SmoothScroll";
import { Preloader } from "@/components/site/Preloader";
import { Cursor } from "@/components/site/Cursor";
import { Nav } from "@/components/site/Nav";
import { HeroStory } from "@/components/site/HeroStory";
import { Marquee } from "@/components/site/Marquee";
import { ServicesWheel } from "@/components/site/ServicesWheel";
import { Why } from "@/components/site/Why";
import { Process } from "@/components/site/Process";
import { Area } from "@/components/site/Area";
import { Faq } from "@/components/site/Faq";
import { ContactSection } from "@/components/site/ContactSection";
import { Closing } from "@/components/site/Closing";
import { Reveals } from "@/components/site/Reveals";
import { FloatingActions } from "@/components/site/FloatingActions";

const TITLE = "PLYFIX — Premium Home Repair Services in Ghaziabad";
const DESCRIPTION =
  "Verified plumbers, electricians, carpenters and painters in Kavi Nagar, Ghaziabad. Listed prices, OTP-confirmed jobs and pay after service.";

export const Route = createFileRoute("/")({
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
  component: Index,
});

function Index() {
  const [ready, setReady] = useState(false);
  return (
    <>
      <SmoothScroll />
      <Preloader onDone={() => setReady(true)} />
      <Cursor />
      <Nav ready={ready} />
      <main>
        <HeroStory ready={ready} />
        <Marquee />
        <ServicesWheel />
        <Why />
        <Process />
        <Area />
        <Faq />
        <ContactSection sourcePage="/" />
      </main>
      <Closing />
      <FloatingActions ready={ready} />
      <Reveals />
    </>
  );
}
