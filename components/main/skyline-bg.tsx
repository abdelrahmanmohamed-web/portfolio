import type { CSSProperties } from "react";
import DesktopBgSvg from "@/assets/bg-desktop.svg";
import MobileBgSvg from "@/assets/bg-mobile.svg";

export function SkylineBg({
  className = "",
  style,
}: {
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <>
      <DesktopBgSvg
        aria-hidden="true"
        className={`hidden md:block ${className}`}
        style={style}
      />
      <MobileBgSvg
        aria-hidden="true"
        className={`block md:hidden ${className}`}
        style={style}
      />
    </>
  );
}
