import type { Metadata } from "next";
import Legal, { type Block } from "@/components/Legal";

export const metadata: Metadata = { title: "Terms and conditions", alternates: { canonical: "/terms-and-condition" } };

const blocks: Block[] = [
  { heading: "Services", text: "Strix Development provides website design, development, and digital solutions for businesses and individuals. Specific service agreements will be outlined in separate contracts." },
  { heading: "Use of the Website", text: "You agree not to use the website in any way that may harm Strix Development or its users. This includes, but is not limited to:", list: ["Distributing malware or engaging in hacking attempts.", "Violating any local, national, or international laws."] },
  { heading: "Intellectual Property", text: "All content on this site—including text, images, logos, and code—is the property of Strix Development unless otherwise stated. Unauthorized use or duplication is prohibited." },
  { heading: "Payment and Refunds", text: "Payment terms will be defined in individual project agreements. Refunds, if applicable, will also be governed by those agreements." },
  { heading: "Third-party Services", text: "We may use third-party services (e.g., hosting, analytics) to enhance functionality. We are not liable for issues arising from their use." },
  { heading: "Limitation of Liability", text: "Strix Development is not responsible for any indirect or consequential losses arising from the use of our services or website." },
  { heading: "Changes to Terms", text: "We reserve the right to update these Terms at any time. Updates will be posted on this page." },
];

export default function Terms() {
  return <Legal title="Terms &" accent="Conditions." blocks={blocks} />;
}
