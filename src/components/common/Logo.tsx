import Link from "next/link";

export default function Logo() {
  return (
    <Link href="/" className="flex flex-col">
      <span className="font-serif text-2xl font-semibold tracking-wide">
        EL Siesta
      </span>

      <span className="text-xs uppercase tracking-[0.25em] text-amber-300">
        Hotel & Resort
      </span>
    </Link>
  );
}
