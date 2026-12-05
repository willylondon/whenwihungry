import { redirect } from "next/navigation";
import { cravingHref, cravingSlugForCategory } from "@/lib/cravings";

export default async function CategoryRedirect({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const craving = cravingSlugForCategory(slug);
  redirect(craving ? cravingHref(craving) : `/browse?category=${encodeURIComponent(slug)}`);
}
