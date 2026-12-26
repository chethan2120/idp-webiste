"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { scrollToId, getLenis } from "@/lib/lenis";

/**
 * Internal link that:
 *  - smooth-scrolls to /#section when already on that page,
 *  - scrolls to top when clicking a link to the current page (e.g. logo on Home).
 * Other routes are handled by Next + SmoothScroll (always start at top).
 */
export default function SmartLink({
  href,
  onNavigate,
  ...rest
}: React.ComponentProps<typeof Link> & { href: string; onNavigate?: () => void }) {
  const pathname = usePathname();

  const onClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onNavigate?.();
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    const [path, hash] = href.split("#");
    const target = path || pathname;
    if (target !== pathname) return;
    e.preventDefault();
    if (hash) {
      scrollToId(hash);
      history.replaceState(null, "", `${pathname}#${hash}`);
    } else {
      const lenis = getLenis();
      if (lenis) lenis.scrollTo(0);
      else window.scrollTo({ top: 0, behavior: "smooth" });
      if (location.hash) history.replaceState(null, "", pathname);
    }
  };

  return <Link href={href} {...rest} onClick={onClick} />;
}
