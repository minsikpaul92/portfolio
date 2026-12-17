import type { Metadata } from "next";
import { ResumeClient } from "@/components/ResumeClient";

export const metadata: Metadata = {
  title: "Resume | Minsik Kim",
  description: "Printable SWE and AI Engineer resume summary for Minsik Kim.",
};

export default function ResumePage() {
  return <ResumeClient />;
}
