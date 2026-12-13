import { PageJsonLd, Shell, PageHero, pageMetadata } from "@/components/site";
import { Card } from "@/components/ui/card";
import { RegisterForm } from "@/components/register-form";
import { getContent } from "@/lib/store";

export const generateMetadata = () => pageMetadata("register", "/register");

export default async function Register() {
  const { home } = await getContent();
  const events = [...home.highlights.map((h) => h.title), "Team trials", "Volunteering for events"];
  return (
    <Shell>
      <PageJsonLd type="WebPage" path="/register" name="Register for events and trials" />
      <PageHero title="Register" intro="Pick an event, team trials or volunteering. The committee will contact you on the email and phone you give." band={0} />
      <section className="mx-auto max-w-2xl px-4 pt-12"><Card><RegisterForm events={events} /></Card></section>
    </Shell>
  );
}
