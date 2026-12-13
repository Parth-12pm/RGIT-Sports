import "server-only";
import { promises as fs } from "node:fs";
import path from "node:path";
import { Pool } from "pg";
import { contentSchema, type Content, type Message, type Registration } from "./schema";
import { seed } from "./seed";

const url = process.env.DATABASE_URL;
let ready: Promise<Pool> | null = null;
function db() {
  ready ??= (async () => {
    const pool = new Pool({ connectionString: url });
    await pool.query("create table if not exists site_store (key text primary key, value jsonb not null)");
    return pool;
  })().catch((e) => { ready = null; throw e; });
  return ready;
}
const file = (key: string) => path.join(process.cwd(), "data", `${key}.json`);

const memory = new Map<string, unknown>(); // last resort when no disk or database is writable (read-only hosts)

async function readPrimary<T>(key: string): Promise<T | null> {
  if (url) {
    const r = await (await db()).query("select value from site_store where key=$1", [key]);
    return (r.rows[0]?.value as T) ?? null;
  }
  try { return JSON.parse(await fs.readFile(file(key), "utf8")) as T; }
  catch (e) { if ((e as NodeJS.ErrnoException).code === "ENOENT") return null; throw e; }
}
async function read<T>(key: string): Promise<T | null> {
  try { const v = await readPrimary<T>(key); return v ?? ((memory.get(key) as T | undefined) ?? null); }
  catch (e) { console.error(`[store] read ${key} failed, using fallback:`, e instanceof Error ? e.message : e); return (memory.get(key) as T | undefined) ?? null; }
}
async function writeFile(key: string, value: unknown) {
  await fs.mkdir(path.dirname(file(key)), { recursive: true });
  const tmp = `${file(key)}.${crypto.randomUUID()}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(value, null, 2));
  await fs.rename(tmp, file(key));
}
async function writePrimary(key: string, value: unknown) {
  if (url) {
    await (await db()).query("insert into site_store(key,value) values($1,$2::jsonb) on conflict(key) do update set value=excluded.value", [key, JSON.stringify(value)]);
    return;
  }
  await writeFile(key, value);
}
/** `lenient` writes (visitor messages) never fail: database, then disk, then memory. Admin content saves report the real error. */
async function write(key: string, value: unknown, lenient = false) {
  try { await writePrimary(key, value); memory.delete(key); return; }
  catch (e) {
    console.error(`[store] write ${key} failed:`, e instanceof Error ? e.message : e);
    if (!lenient) throw e;
  }
  if (url) { try { await writeFile(key, value); memory.delete(key); return; } catch { /* fall through */ } }
  memory.set(key, value);
  console.warn(`[store] ${key} is only held in memory. Set DATABASE_URL (or use a host with a writable disk) so it survives restarts.`);
}

const isObj = (v: unknown): v is Record<string, unknown> => !!v && typeof v === "object" && !Array.isArray(v);
function merge(base: unknown, over: unknown): unknown {
  if (!isObj(base) || !isObj(over)) return over ?? base;
  return Object.fromEntries([...new Set([...Object.keys(base), ...Object.keys(over)])].map((k) => [k, k in over ? merge(base[k], over[k]) : base[k]]));
}
export async function getContent(): Promise<Content> {
  const saved = await read<unknown>("content");
  if (!saved) return seed;
  // Fill any fields added since the content was saved, so updates never break an existing site.
  const parsed = contentSchema.safeParse(merge(seed, saved));
  if (parsed.success) return parsed.data;
  console.error("[store] saved content is invalid, showing defaults:", parsed.error.issues[0]);
  return seed;
}
export const saveContent = (c: Content) => write("content", c);
export const getMessages = async () => (await read<Message[]>("messages")) ?? [];

let queue: Promise<unknown> = Promise.resolve();
function mutate(fn: (m: Message[]) => Message[]) {
  const next = queue.then(async () => write("messages", fn(await getMessages()).slice(0, 500), true));
  queue = next.catch(() => undefined);
  return next;
}
export const addMessage = (m: Message) => mutate((all) => [m, ...all]);
export const deleteMessage = (id: string) => mutate((all) => all.filter((m) => m.id !== id));

export const getRegistrations = async () => (await read<Registration[]>("registrations")) ?? [];
function mutateRegs(fn: (m: Registration[]) => Registration[]) {
  const next = queue.then(async () => write("registrations", fn(await getRegistrations()).slice(0, 5000), true));
  queue = next.catch(() => undefined);
  return next;
}
export const addRegistration = (r: Registration) => mutateRegs((all) => [r, ...all]);
export const deleteRegistration = (id: string) => mutateRegs((all) => all.filter((r) => r.id !== id));
