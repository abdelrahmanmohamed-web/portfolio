import type { CSSProperties } from "react";
import BgSvg from "@/assets/bg.svg";

export function SkylineBg({
  className,
  style,
}: {
  className?: string;
  style?: CSSProperties;
}) {
  return <BgSvg aria-hidden="true" className={className} style={style} />;
}
