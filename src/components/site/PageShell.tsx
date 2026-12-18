import type { ReactNode } from "react";
import { SmoothScroll } from "./SmoothScroll";
import { Cursor } from "./Cursor";
import { Nav } from "./Nav";
import { Closing } from "./Closing";
import { Reveals } from "./Reveals";
import { FloatingActions } from "./FloatingActions";

/** Frame shared by the inner pages: smooth scroll, nav, footer and the page-wide reveals. */
export function PageShell({ children }: { children: ReactNode }) {
  return (
    <>
      <SmoothScroll />
      <Cursor />
      <Nav ready />
      <main>{children}</main>
      <Closing />
      <FloatingActions ready />
      <Reveals />
    </>
  );
}
