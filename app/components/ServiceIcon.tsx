type ServiceIconProps = {
  kind: string;
};

export default function ServiceIcon({ kind }: ServiceIconProps) {
  if (kind === "protection") {
    return (
      <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path d="m24 6 14 5v10c0 9-5.8 16-14 21-8.2-5-14-12-14-21V11l14-5Z" />
        <path d="m17 24 5 5 10-11" />
      </svg>
    );
  }

  if (kind === "coating") {
    return (
      <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path d="M24 7c-5 8-12 15-12 23a12 12 0 0 0 24 0C36 22 29 15 24 7Z" />
        <path d="M19 30a5 5 0 0 0 5 5" />
      </svg>
    );
  }

  if (kind === "tint") {
    return (
      <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path d="M7 29.5h34l-4-10a4 4 0 0 0-3.8-2.7H14.8A4 4 0 0 0 11 19.5l-4 10Z" />
        <path d="M5.5 29.5v6h5v-3h27v3h5v-6M15 17l3 12.5M33 17l-3 12.5" />
      </svg>
    );
  }

  if (kind === "body") {
    return (
      <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path d="M8 29.5h32l-3.4-9.2a4 4 0 0 0-3.8-2.6H16.8a4 4 0 0 0-3.8 2.6L9.6 29.5Z" />
        <path d="M6.5 29.5v7h4v-3h27v3h4v-7M14 29.5l2.2-6h15.6l2.2 6" />
        <path d="M18 37h12" />
      </svg>
    );
  }

  if (kind === "accessories") {
    return (
      <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path d="M24 6v36M6 24h36M11.3 11.3l25.4 25.4m0-25.4L11.3 36.7" />
        <circle cx="24" cy="24" r="15" />
        <circle cx="24" cy="24" r="5" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path d="m24 7 2.7 9.3L36 19l-9.3 2.7L24 31l-2.7-9.3L12 19l9.3-2.7L24 7Z" />
      <path d="m37 28 1.7 5.3L44 35l-5.3 1.7L37 42l-1.7-5.3L30 35l5.3-1.7L37 28ZM11 29l1.5 4.5L17 35l-4.5 1.5L11 41l-1.5-4.5L5 35l4.5-1.5L11 29Z" />
    </svg>
  );
}
