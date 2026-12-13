import { FiArrowDown, FiArrowRight, FiArrowUpRight } from "react-icons/fi";

type ArrowIconProps = {
  direction?: "right" | "diagonal" | "down";
  className?: string;
};

const icons = {
  right: FiArrowRight,
  diagonal: FiArrowUpRight,
  down: FiArrowDown,
};

export default function ArrowIcon({
  direction = "right",
  className,
}: ArrowIconProps) {
  const Icon = icons[direction];
  return <Icon className={className} aria-hidden="true" focusable="false" />;
}
