import Image from "next/image";
import Link from "next/link";

export default function BrandMark({ label }: { label: string }) {
  return (
    <Link className="brand" href="/" aria-label={label}>
      <Image
        className="brand-logo"
        src="/images/next-level-brand.png"
        alt=""
        width={56}
        height={56}
        sizes="56px"
      />
      <span className="brand-type">
        <strong>
          <span className="brand-next">NEXT</span>
          <em className="brand-level">LEVEL</em>
        </strong>
        <span>AUTO MAINT</span>
      </span>
    </Link>
  );
}
