import { PageJsonLd, Shell, PageHero, pageMetadata } from "@/components/site";
import { Card } from "@/components/ui/card";
import { ContactForm } from "@/components/contact-form";
import { getContent } from "@/lib/store";

export const generateMetadata = () => pageMetadata("contact", "/contact");

export default async function Contact() {
  const { contact: c } = await getContent();
  return (
    <Shell>
      <PageJsonLd type="ContactPage" path="/contact" name={c.title} />
      <PageHero title={c.title} intro={c.intro} band={3} />
      <div className="mx-auto grid max-w-6xl gap-6 px-4 pt-10 lg:grid-cols-2">
        <Card><ContactForm /></Card>
        <Card className="space-y-3">
          <h2 className="text-2xl">Find us</h2>
          <p>{c.address}</p><p>Email: {c.email}</p><p>Phone: {c.phone}</p>
          <p>Instagram: {c.instagram}</p><p>Gymkhana room: {c.gymkhana}</p>
          <iframe title="Map to RGIT" loading="lazy" className="h-80 w-full rounded-lg border-2" src={`https://maps.google.com/maps?q=${encodeURIComponent(c.mapQuery)}&output=embed`} />
        </Card>
      </div>
    </Shell>
  );
}
