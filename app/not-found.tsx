import Link from "next/link";
export default function NotFound() {
  return <main className="jaali flex min-h-screen flex-col items-center justify-center gap-4 p-6 text-center"><h1 className="text-5xl text-primary">Out of bounds!</h1><p>This page does not exist.</p><Link href="/" className="underline">Back to the pavilion</Link></main>;
}
