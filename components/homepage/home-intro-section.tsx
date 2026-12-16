import Image from "next/image"
import { Icons } from "@/components/icons"
import { typedResumeData } from "@/lib/types/resume"
import { Badge } from "../ui/badge"

export function HomeIntroSection() {
  const { firstName, lastName, work, contact } = typedResumeData
  const currentRole = work[0]

  return (
    <div className="flex w-full flex-col gap-10">
      <div className="flex items-center gap-4 sm:gap-6">
        <Image
          src="/mva_profile.webp"
          alt={`${firstName} ${lastName}`}
          width={96}
          height={96}
          priority
          className="size-16 shrink-0 rounded-full sm:size-24"
        />
        <h1 className="text-[clamp(1.625rem,8vw,4rem)] leading-[1.1] font-light tracking-[-0.025em] whitespace-nowrap">
          {firstName} <span className="text-muted-foreground">{lastName}</span>
        </h1>
      </div>

      <div className="flex flex-wrap items-start gap-x-16 gap-y-12">
        <div className="flex flex-[3_1_320px] flex-col gap-8">
          <p className="max-w-md text-xl leading-relaxed text-pretty text-muted-foreground">
            Building <span className="text-foreground">AI</span> systems that <span className="text-foreground">improve</span>{" "}
            <span className="text-foreground">efficiency</span> and enhance user &amp;{" "}
            <span className="text-foreground">developer experience</span> at scale
          </p>

          <div className="flex flex-col gap-5">
            <p className="max-w-md leading-relaxed text-pretty text-muted-foreground">
              Always interested in opportunities, collaborations, and conversations about technology.
            </p>
            <div className="flex flex-wrap gap-4">
              {contact.social.map((social) => {
                const SocialIcon = Icons[social.icon as keyof typeof Icons]

                return (
                  <a
                    key={social.name}
                    href={social.url}
                    className="flex items-center gap-2 rounded-[10px] border border-border px-5 py-3 text-foreground transition-colors duration-300 hover:border-ring"
                  >
                    {SocialIcon ? <SocialIcon className="size-4" /> : null}
                    <span>{social.name}</span>
                  </a>
                )
              })}
            </div>
          </div>
        </div>

        <div className="flex flex-[2_1_240px] flex-col gap-8">
          <div className="flex flex-col gap-4">
            <div className="font-mono text-[13px] text-muted-foreground">CURRENTLY</div>
            <div className="flex flex-col gap-1.5">
              <div className="text-foreground">{currentRole.title}</div>
              <div className="text-muted-foreground">@ {currentRole.company}</div>
              <div className="text-xs text-muted-foreground">{currentRole.start} - Present</div>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <div className="font-mono text-[13px] text-muted-foreground">RECENT FOCUS</div>
            <div className="flex flex-wrap gap-2">
              {currentRole.badges.map((skill) => (
                <Badge key={skill}>{skill}</Badge>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
