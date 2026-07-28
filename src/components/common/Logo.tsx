import Image from "next/image";
import Link from "next/link";

export default function Logo() {
  return (
    <Link href="/" className="relative h-40 w-62.5">
      <Image
        src="/images/logo.png"
        alt="EL Siesta Hotel & Resort"
        fill
        sizes="250px"
        priority
        className="object-contain object-left"
      />
    </Link>
  );
}
