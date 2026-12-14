import { z } from "zod";

const text = z.string().max(2000);
const href = z.string().max(500).regex(/^(\/(?!\/)|https:\/\/|mailto:|tel:|#|$)/, "Link must start with /, https://, mailto:, tel: or #");
const image = z.string().max(500).regex(/^(https:\/\/res\.cloudinary\.com\/|\/(?!\/)|$)/, "Image must be a Cloudinary URL");
const list = <T extends z.ZodTypeAny>(t: T) => z.array(t).max(300);
const card = z.object({ title: text, text });
const label = z.object({ eyebrow: text, title: text });
const link = z.object({ label: text, href });
const seo = z.object({ title: text, description: text });

export const contentSchema = z.object({
  site: z.object({ name: text, college: text, logo: image, ogImage: image, nav: list(link), footerNote: text, footerLinks: list(link) }),
  seo: z.object({ home: seo, about: seo, activities: seo, team: seo, contact: seo, gallery: seo.default({ title: "Photo Gallery", description: "Photos from RGIT sports events: Olympia, Ranangan, Impulse Marathon, yoga camps and more." }), register: seo.default({ title: "Register for Events and Trials", description: "Register for RGIT sports events, team trials or volunteering." }) }),
  home: z.object({
    eyebrow: text, headline: text, headlineAccent: text, intro: text, heroImage: image,
    primaryCta: link, secondaryCta: link, marquee: list(text), stats: list(z.object({ value: text, label: text })),
    flagship: label, highlights: list(z.object({ title: text, text, when: text.default("") })),
    notices: z.object({ title: text, items: list(z.object({ tag: text, text, date: text, href })) }),
    games: label, badminton: card, chess: card, wins: label,
    leads: z.object({ title: text, intro: text, people: list(z.object({ name: text, role: text, contact: text })) }),
    closingTitle: text, closingText: text, closingCta: link,
  }),
  about: z.object({ title: text, intro: text, facilities: list(card), support: list(card), sports: list(text), yogaTitle: text, yogaText: text, image }),
  activities: z.object({
    title: text, intro: text,
    events: list(z.object({ name: text, year: text, date: text, type: text, sports: text, image })),
    achievements: list(z.object({ title: text, year: text, sport: text, players: text, image })),
    gallery: list(z.object({ image, caption: text.default(""), event: text.default(""), category: text.default("Other"), takenOn: z.string().max(10).default("") })),
  }),
  team: z.object({
    title: text, intro: text, year: text,
    levels: list(z.object({
      name: text, layout: z.enum(["cards", "compact"]),
      roles: list(z.object({ title: text, members: list(z.object({ name: text, branch: text, photo: image, gender: z.enum(["", "male", "female"]).default("") })) })),
    })),
  }),
  contact: z.object({ title: text, intro: text, address: text, email: text, phone: text, instagram: text, gymkhana: text, mapQuery: text }),
});
export type Content = z.infer<typeof contentSchema>;

export const messageSchema = z.object({
  name: z.string().trim().min(2, "Enter your name").max(80),
  email: z.string().trim().email("Enter a valid email").max(120),
  subject: z.string().trim().min(2, "Add a subject").max(120),
  message: z.string().trim().min(10, "Write at least 10 characters").max(1500),
});
export type Message = z.infer<typeof messageSchema> & { id: string; at: string };

export const registrationSchema = z.object({
  name: z.string().trim().min(2, "Enter your name").max(80),
  email: z.string().trim().email("Enter a valid email").max(120),
  phone: z.string().trim().regex(/^[0-9+\-\s]{8,15}$/, "Enter a valid phone number"),
  branch: z.string().trim().min(2, "Enter your branch").max(40),
  year: z.string().trim().min(1, "Choose your year").max(20),
  event: z.string().trim().min(2, "Choose an event").max(120),
  note: z.string().trim().max(500).optional().default(""),
});
export type Registration = z.infer<typeof registrationSchema> & { id: string; at: string };
