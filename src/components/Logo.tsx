import { BRAND } from "../data/drive";
import { cn } from "../utils/cn";

type Props = { className?: string; variant?: "dark" | "light" };

/** Official Akhavan Home logotype supplied by akhavanhome.com. */
export default function Logo({ className, variant = "dark" }: Props) {
  return (
    <img
      src={variant === "light" ? BRAND.logoWhite : BRAND.logoDark}
      alt="خانه اخوان - نمایندگی رسمی اخوان"
      width={298}
      height={133}
      decoding="async"
      draggable={false}
      className={cn("h-[28px] w-auto shrink-0 object-contain", className)}
    />
  );
}
