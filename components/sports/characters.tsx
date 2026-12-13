import { Halo, PatternOverlay } from "./ornaments";
import { Art, TILE_BGS, type ArtName } from "./art";

/* Team placeholder portraits: illustrated faces on pastel, patterned tiles.
   Gender comes from the admin field when set, otherwise from the first name; the face, tile colour and pattern come from a
   hash of the name so they stay stable. Uploading a real photo replaces all of this. */
function hash(s: string) { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
const MALE: ArtName[] = ["avatar-1", "avatar-2"];
const FEMALE: ArtName[] = ["avatar-3", "avatar-4"];
const FEMALE_NAMES = new Set(("bhumi nidhi tanishka vedika sharvari priti shreya janhavi vaishnavi aarushi misbah annika jyoti prapti simran shubhra ayushi sakshi devki palak gauri kripa prisha aishwarya ananya diya riya pooja neha sneha isha kavya shruti kajal komal pallavi mansi nikita rutuja ankita trupti snehal").split(" "));
const FEMALE_FULL = new Set(["pranjal tiwari"]);
export type Gender = "" | "male" | "female";
export function genderFor(name: string, given?: string): Gender {
  if (given === "male" || given === "female") return given;
  const n = name.trim().toLowerCase();
  if (/^(prof|dr)\.?\s/.test(n) && !FEMALE_NAMES.has(n.split(/\s+/)[1] ?? "")) return "";
  if (FEMALE_FULL.has(n) || FEMALE_NAMES.has(n.split(/\s+/)[0] ?? "")) return "female";
  return "";
}
const MALE_NAMES = new Set(("shubham prem harsh mihir pranjal sumit tejas ritesh parth lokesh aadi sajjan sugam utkarsh rajashekhar aryan shreyas arunav rupesh vinit varad suyash tanishq himanshu jigar aditya yash khan viraj saalim roshan hrishkesh aman kshitij tanish uday shreyash ameya sarvesh ayush soham deepak").split(" "));
function pick(name: string, g: Gender, h: number): ArtName {
  const first = name.replace(/^(prof|dr)\.?\s+/i, "").trim().toLowerCase().split(/\s+/)[0] ?? "";
  const set = g === "female" ? FEMALE : g === "male" || MALE_NAMES.has(first) ? MALE : [...MALE, ...FEMALE];
  return set[(h >>> 9) % set.length]!;
}

export function Avatar({ name, gender, shape = "circle", className = "" }: { name: string; gender?: string; shape?: "arch" | "circle" | "fill"; className?: string }) {
  const h = hash(name);
  const fill = shape === "fill", arch = shape === "arch";
  const [top, bot] = TILE_BGS[(h >>> 5) % TILE_BGS.length]!;
  const face = pick(name, genderFor(name, gender), h);
  return (
    <span aria-hidden className={`relative block overflow-hidden ${fill ? "size-full" : arch ? "arch aspect-[4/5] w-full" : "aspect-square rounded-full"} ${className}`} style={{ background: `linear-gradient(180deg, ${top}, ${bot})` }}>
      <PatternOverlay variant={(h >>> 4) % 4} />
      <Halo className="absolute left-1/2 top-[8%] w-[88%] -translate-x-1/2 opacity-60" />
      <Art name={face} flat flip={((h >>> 13) & 1) === 1} className="absolute inset-x-0 bottom-0 mx-auto h-[68%] w-auto max-w-[78%] object-contain object-bottom" />
    </span>
  );
}
