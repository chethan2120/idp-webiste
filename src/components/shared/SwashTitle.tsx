import { cn } from "@/lib/cn";

/**
 * Serif title in the teal-slate gradient: a big line plus a small italic line.
 * Lines blur in through [data-blur] (MotionRoot).
 */
export default function SwashTitle({
  as: Tag = "h2",
  main,
  small,
  smallPos = "below",
  align = "center",
  tone = "ink",
  size = "xl",
  className,
}: {
  as?: "h1" | "h2" | "h3";
  main: string;
  small?: string;
  smallPos?: "above" | "below";
  align?: "center" | "left" | "right";
  tone?: "ink" | "light";
  size?: "xl" | "lg";
  className?: string;
}) {
  const grad = tone === "ink" ? "ink-gradient" : "light-gradient";
  const smallEl = small && (
    <span data-blur className={cn(grad, "block text-[clamp(1.3rem,2.4vw,2.2rem)] leading-tight")}>
      {small}
    </span>
  );
  return (
    <Tag
      className={cn(
        "serif",
        align === "center" && "text-center",
        align === "right" && "text-right",
        className,
      )}
    >
      {smallPos === "above" && smallEl}
      <span
        data-blur
        className={cn(grad, "block leading-[0.92]", size === "xl" ? "text-[clamp(3.4rem,9vw,8.5rem)]" : "text-[clamp(2.8rem,6.5vw,6rem)]")}
        style={{ fontStyle: "normal" }}
      >
        {main}
      </span>
      {smallPos === "below" && smallEl}
    </Tag>
  );
}
