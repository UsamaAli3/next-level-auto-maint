import type { ComponentProps } from "react";

export function Select({ className = "", ...props }: ComponentProps<"select">) {
  return (
    <select
      data-slot="select"
      className={`ui-select ${className}`.trim()}
      {...props}
    />
  );
}
