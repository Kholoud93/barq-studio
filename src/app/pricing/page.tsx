import { PricingContent } from "@/components/pages/pricing-content";
import { ServiceFaqJsonLd } from "@/components/shared/json-ld";
import { pricingFaqs } from "@/data/pricing";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  title: "Website & Online Store Prices in Egypt | BARQ STUDIO Packages",
  description:
    "BARQ STUDIO listed prices: a starter website or store from 7,500 EGP, a full online store at 14,000 EGP, business systems from 25,000 EGP, and monthly maintenance plans.",
  path: "/pricing",
  absoluteTitle: true,
  keywords: [
    "website price Egypt",
    "online store price Egypt",
    "سعر عمل متجر إلكتروني في مصر",
    "أسعار تصميم المواقع في مصر",
    "أسعار برق ستوديو",
  ],
});

export default function PricingPage() {
  return (
    <>
      <ServiceFaqJsonLd faqs={pricingFaqs} />
      <PricingContent />
    </>
  );
}
