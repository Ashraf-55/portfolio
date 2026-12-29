import type { ReactNode } from "react";
import { Shell, metadataFor } from "@/components/Shell";
import { en } from "@/content";
import "../../globals.css";

export { viewport } from "@/components/Shell";
export const metadata = metadataFor(en);

export default function Layout({ children }: { children: ReactNode }) {
  return <Shell c={en}>{children}</Shell>;
}
