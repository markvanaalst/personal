import Link from "next/link"
import settings from "@/content/settings.json"
import { fromHomeTransition } from "@/lib/transitions"

/** The navbar is hidden on the homepage, so these links take its place: a row above the content, or a column beside it on wide screens. */
export function HomeSideNav() {
  return (
    <nav
      aria-label="Main"
      className="-ml-1 flex gap-5 min-[75rem]:absolute min-[75rem]:top-1/2 min-[75rem]:right-full min-[75rem]:mr-12 min-[75rem]:-translate-y-1/2 min-[75rem]:flex-col"
    >
      {settings.topNavbar.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          transitionTypes={[fromHomeTransition]}
          className="p-1 font-mono text-[13px] tracking-[0.04em] text-muted-foreground uppercase transition-colors hover:text-foreground"
        >
          {link.label}
        </Link>
      ))}
    </nav>
  )
}
