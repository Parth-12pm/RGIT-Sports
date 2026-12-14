import { PageJsonLd, Shell, PageHero, Section, pageMetadata } from "@/components/site";
import { Gallery } from "@/components/gallery";
import { getContent } from "@/lib/store";

export const generateMetadata = () => pageMetadata("gallery", "/gallery");

export default async function GalleryPage() {
  const { activities: a } = await getContent();
  return (
    <Shell>
      <PageJsonLd type="CollectionPage" path="/gallery" name="Photo gallery" />
      <PageHero title="Photo gallery" intro="Moments from Olympia, Ranangan, the marathon, yoga camps and more. Tap a photo to open it, then zoom in as close as you like." band={1} />
      <Section title="Photos" motif={4}><Gallery photos={a.gallery} /></Section>
    </Shell>
  );
}
