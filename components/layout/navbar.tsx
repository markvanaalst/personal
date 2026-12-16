"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ViewTransition } from "react";
import { ThemeSwitcher } from "@/components/layout/theme-switcher";
import { Logo, LogoIcon } from "@/components/shared/logo";
import settings from "@/content/settings.json";
import { fromHomeTransition } from "@/lib/transitions";
import { typedResumeData } from "@/lib/types/resume";
import { cn } from "@/lib/utils";

const navLinks = settings.topNavbar;

export function Navbar() {
  const pathname = usePathname();

  if (pathname === "/") return null;

  return (
    // The navbar is hidden on the homepage, so it mounts (and slides in) when navigating away from it.
    <ViewTransition enter={{ [fromHomeTransition]: "navbar-enter", default: "none" }} default="none">
    <header className="sticky top-0 z-20 w-full border-b border-border bg-background/80 backdrop-blur-[10px]">
      {/* Equal 1fr side columns keep the menu centered regardless of the logo and switcher widths. */}
      <div className="grid h-16 w-full grid-cols-[1fr_auto_1fr] items-center gap-4 px-4 sm:gap-6 sm:px-6">
        <Link href="/" className="-ml-2 shrink-0 justify-self-start text-foreground">
          {/* -ml-2 offsets the SVG's built-in left padding so the mark lines up with the navbar padding. The full wordmark doesn't fit next to the nav links on phones, so show the icon there. */}
          <LogoIcon className="size-8 sm:hidden" aria-hidden="true" />
          <Logo className="hidden h-8 w-auto sm:block" aria-hidden="true" />
          <span className="sr-only">
            {typedResumeData.firstName} {typedResumeData.lastName}
          </span>
        </Link>
        <nav className="flex gap-4 text-sm sm:gap-5">
          {navLinks.map((link) => {
            const isActive = pathname === link.href || pathname.startsWith(`${link.href}/`);

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "transition-colors hover:text-foreground",
                  isActive ? "text-foreground" : "text-muted-foreground",
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <ThemeSwitcher className="justify-self-end" />
      </div>
    </header>
    </ViewTransition>
  );
}
