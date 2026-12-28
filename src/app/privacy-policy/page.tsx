import type { Metadata } from "next";
import Legal, { type Block } from "@/components/Legal";

export const metadata: Metadata = { title: "Privacy policy", alternates: { canonical: "/privacy-policy" } };

const blocks: Block[] = [
  { heading: "Information We Collect", list: ["Personal Information: Name, email, phone number (when you contact us or request a quote)", "Usage Data: IP address, browser type, pages visited (via cookies or analytics tools)"] },
  { heading: "How We Use Your Information", list: ["Respond to inquiries or requests", "Improve website functionality and user experience", "Provide project updates and client communication"] },
  { heading: "Cookies", text: "We use cookies to track website performance and user behavior. You can disable cookies through your browser settings." },
  { heading: "Sharing Your Data", text: "We do not sell, rent, or trade your personal information. We may share it with trusted third parties only to perform core services (e.g., email communication tools, analytics)." },
  { heading: "Data Security", text: "We use secure technologies and protocols to protect your information. However, no system is 100% secure, and we cannot guarantee complete protection." },
  { heading: "Your Rights", list: ["Access the personal data we hold", "Request corrections or deletion", "Withdraw consent for data processing"] },
  { heading: "Contact Us", text: "If you have questions about this Privacy Policy, please contact us at info@strixdevelopment.net or +91-8557017061." },
  { heading: "Updates", text: "We may update this policy from time to time. The updated version will be available on this page." },
];

export default function Privacy() {
  return <Legal title="Privacy" accent="Policy." blocks={blocks} />;
}
