import { HomeIntroSection } from "@/components/homepage/home-intro-section"
import { HomeSideNav } from "@/components/homepage/home-side-nav"
import { SiteFooter } from "@/components/layout/footer"

export function HomePage() {
  return (
    <div className="bg-background text-foreground transition-colors duration-300">
      <div className="mx-auto flex min-h-dvh max-w-4xl flex-col">
        <main className="flex flex-1 items-center px-6 py-12 sm:px-12 lg:px-16">
          <div className="relative flex w-full flex-col gap-10">
            <HomeSideNav />
            <HomeIntroSection />
          </div>
        </main>

        <SiteFooter className="mx-6 py-8 sm:mx-12 lg:mx-16" />
      </div>
    </div>
  )
}
