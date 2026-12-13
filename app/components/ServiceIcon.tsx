import {
  FiDroplet,
  FiEyeOff,
  FiSettings,
  FiShield,
  FiStar,
  FiSun,
  FiTruck,
} from "react-icons/fi";
import type { IconType } from "react-icons";

type ServiceIconProps = {
  kind: string;
};

const icons: Record<string, IconType> = {
  detail: FiDroplet,
  protection: FiShield,
  coating: FiSun,
  tint: FiEyeOff,
  body: FiTruck,
  accessories: FiSettings,
};

export default function ServiceIcon({ kind }: ServiceIconProps) {
  const Icon = icons[kind] ?? FiStar;
  return <Icon aria-hidden="true" focusable="false" />;
}
