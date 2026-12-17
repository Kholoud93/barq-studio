import { LocaleRedirect } from "@/components/layout/locale-redirect";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({ path: "/", noIndex: true });

export default function LocaleHomePage() {
  return <LocaleRedirect locale="en" />;
}
