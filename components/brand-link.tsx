import Link from "next/link";

export function BrandLink() {
  return (
    <Link href="/#about" className="brand" aria-label="Alan Liu">
      <svg width="42" height="32" viewBox="0 0 44 32" aria-hidden="true" fill="currentColor">
        <path d="M0 29 15 3h6l5 26h-6l-1-6h-8l3-5h4l-1.5-8L6.5 29Z" />
        <path fill="var(--blue)" d="M25 3h6l4 20h9l-3.5 6h-10Z" />
      </svg>
      <span>Alan Liu</span>
    </Link>
  );
}
