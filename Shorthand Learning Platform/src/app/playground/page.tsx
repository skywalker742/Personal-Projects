import type { Metadata } from "next";
import { Playground } from "@/components/playground/Playground";

export const metadata: Metadata = { title: "Playground · Gregg Simplified" };

export default function Page() {
  return <Playground />;
}
