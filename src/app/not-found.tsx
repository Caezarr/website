import { PageLayout } from "@/components/layout/page-layout";
import { NotFoundSection } from "@/components/not-found-section";

export const dynamic = "force-static";

/** Unknown URLs outside /fr, /nl and /france: those have their own 404 page. */
export default function NotFound() {
  return (
    <PageLayout>
      <NotFoundSection locale="en" />
    </PageLayout>
  );
}
