import Image from "next/image";

interface LogoProps {
  imageSize?: number;
  fontSize?: string;
  className?: string;
}

export default function Logo({
  imageSize = 50,
  fontSize = "text-2xl",
  className = "",
}: LogoProps) {
  return (
    <div className={`flex flex-row items-center gap-2 ${className}`}>
      <Image
        src="/G-logo.svg"
        alt="GELOTECH Logo"
        width={imageSize}
        height={imageSize}
        className="object-contain h-auto"
      />

      <p
        className={`font-michroma ${fontSize} font-bold tracking-wider text-foreground`}
      >
        GELO
        <span className="text-accent">TECH</span>
      </p>
    </div>
  );
}
