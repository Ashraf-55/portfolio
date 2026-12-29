import type { ReactNode } from "react";
import { Shell, metadataFor } from "@/components/Shell";
import { ar } from "@/content";
import "../globals.css";

export { viewport } from "@/components/Shell";
export const metadata = metadataFor(ar);

export default function Layout({ children }: { children: ReactNode }) {
  return <Shell c={ar}>{children}</Shell>;
}
