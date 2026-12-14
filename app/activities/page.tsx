import Link from "next/link";
import { PageJsonLd, Shell, PageHero, Section, pageMetadata } from "@/components/site";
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
      <Section title="Photos" motif={4}>
        <p className="text-center text-lg text-muted-foreground">{a.gallery.length ? `${a.gallery.length} photos from our events, filterable by sport and event.` : "Event photos will be added here soon."}</p>
        <p className="mt-4 text-center"><Link href="/gallery" className="inline-block rounded-full bg-primary px-6 py-3 font-bold text-primary-foreground shadow-lg hover:-translate-y-0.5">Open the photo gallery</Link></p>
      </Section>
    </Shell>
  );
}
