import { HomePage } from "@/components/homepage/home-page"
import { pageMetadata } from "@/lib/metadata"
import { siteDescription, siteTitle } from "@/lib/site"

export const metadata = pageMetadata({
  title: siteTitle,
  description: siteDescription,
  path: "/",
  absoluteTitle: true,
})

export default function Page() {
  return <HomePage />
}
