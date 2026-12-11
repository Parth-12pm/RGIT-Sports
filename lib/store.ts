import "server-only";
import { promises as fs } from "node:fs";
import path from "node:path";
import { Pool } from "pg";
import { contentSchema, type Content, type Message } from "./schema";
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

async function read<T>(key: string): Promise<T | null> {
  if (url) {
    const r = await (await db()).query("select value from site_store where key=$1", [key]);
    return (r.rows[0]?.value as T) ?? null;
  }
  try { return JSON.parse(await fs.readFile(file(key), "utf8")) as T; }
  catch (e) { if ((e as NodeJS.ErrnoException).code === "ENOENT") return null; throw e; }
}
async function write(key: string, value: unknown) {
  if (url) {
    await (await db()).query("insert into site_store(key,value) values($1,$2::jsonb) on conflict(key) do update set value=excluded.value", [key, JSON.stringify(value)]);
    return;
  }
  await fs.mkdir(path.dirname(file(key)), { recursive: true });
  const tmp = `${file(key)}.${crypto.randomUUID()}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(value, null, 2));
  await fs.rename(tmp, file(key));
}

export async function getContent(): Promise<Content> {
  const saved = await read<unknown>("content");
  return saved ? contentSchema.parse(saved) : seed;
}
export const saveContent = (c: Content) => write("content", c);
export const getMessages = async () => (await read<Message[]>("messages")) ?? [];

let queue: Promise<unknown> = Promise.resolve();
function mutate(fn: (m: Message[]) => Message[]) {
  const next = queue.then(async () => write("messages", fn(await getMessages()).slice(0, 500)));
  queue = next.catch(() => undefined);
  return next;
}
export const addMessage = (m: Message) => mutate((all) => [m, ...all]);
export const deleteMessage = (id: string) => mutate((all) => all.filter((m) => m.id !== id));
