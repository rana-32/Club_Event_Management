import Image from "next/image";

export default function LogoMark({ className = "h-8 w-8" }) {
  return (
    <span className={`relative block shrink-0 ${className}`}>
      <Image
        src="/logo/comptron-mark.png"
        alt="Comptron logo"
        fill
        sizes="80px"
        className="object-contain"
        priority
      />
    </span>
  );
}