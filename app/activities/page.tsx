import { PageJsonLd, Shell, PageHero, Section, Photo, pageMetadata } from "@/components/site";
import { ActivityBrowser } from "@/components/activity-browser";
import { getContent } from "@/lib/store";

export const generateMetadata = () => pageMetadata("activities", "/activities");

export default async function Activities() {
  const { activities: a } = await getContent();
  return (
    <Shell>
      <PageJsonLd type="CollectionPage" path="/activities" name={a.title} />
      <PageHero title={a.title} intro={a.intro} band={2} />
      <ActivityBrowser events={a.events} achievements={a.achievements} />
      {a.gallery.length > 0 && (
        <Section title="Photos" motif={4}><div className="grid grid-cols-2 gap-4 md:grid-cols-4">{a.gallery.map((g, i) => <figure key={i}>{/* IMAGE SLOT: gallery photo, 3:4 portrait (admin > Activities > Gallery) */}<Photo src={g.image} alt={g.caption} slot={g.caption || "Event photo, 3:4 portrait"} className="arch aspect-[3/4]" /><figcaption className="mt-2 text-center">{g.caption}</figcaption></figure>)}</div></Section>
      )}
    </Shell>
  );
}
