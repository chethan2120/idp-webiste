import { cn } from "@/lib/cn";

/** Upper-case statement + italic serif second line (docs/04 style rule). */
export default function SectionHeading({
  as: Tag = "h2",
  upper,
  serif,
  eyebrow,
  className,
  size = "h2",
  now,
  align = "left",
}: {
  as?: "h1" | "h2" | "h3";
  upper: string;
  serif?: string;
  eyebrow?: string;
  className?: string;
  size?: "display" | "h2";
  now?: boolean;
  align?: "left" | "center";
}) {
  return (
    <div className={cn(align === "center" && "text-center", className)}>
      {eyebrow && (
        <p className="t-label mb-5 flex items-center gap-3 opacity-80 md:mb-7" data-reveal>
          <span className="inline-block h-px w-8 bg-current opacity-60" aria-hidden />
          {eyebrow}
        </p>
      )}
      <Tag
        className={cn(size === "display" ? "t-display" : "t-h2", "text-balance uppercase")}
        data-split={now ? "now" : ""}
      >
        {upper}
        {serif && (
          <>
            {" "}
            <span className="serif block">{serif}</span>
          </>
        )}
      </Tag>
    </div>
  );
}
