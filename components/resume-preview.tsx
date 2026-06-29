import { Globe, Mail, MapPin, Phone } from "lucide-react"
import type { ResumeData } from "@/lib/resume-types"

function SectionTitle({ children }: { children: string }) {
  return (
    <h2 className="mb-3 border-b border-neutral-200 pb-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
      {children}
    </h2>
  )
}

function dateRange(start: string, end: string, current?: boolean) {
  const right = current ? "Present" : end
  if (!start && !right) return ""
  return [start, right].filter(Boolean).join(" — ")
}

export function ResumePreview({ data }: { data: ResumeData }) {
  const { personal, education, experience, skills } = data

  return (
    <div className="mx-auto w-full max-w-[640px] bg-white text-neutral-800 shadow-sm ring-1 ring-neutral-200">
      <div className="p-8 sm:p-10">
        {/* Header */}
        <header className="mb-6">
          <h1 className="text-pretty text-3xl font-bold tracking-tight text-neutral-900">
            {personal.fullName || "Your Name"}
          </h1>
          {personal.title && <p className="mt-1 text-base font-medium text-primary">{personal.title}</p>}

          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-neutral-500">
            {personal.email && (
              <span className="flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                {personal.email}
              </span>
            )}
            {personal.phone && (
              <span className="flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                {personal.phone}
              </span>
            )}
            {personal.location && (
              <span className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                {personal.location}
              </span>
            )}
            {personal.website && (
              <span className="flex items-center gap-1.5">
                <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                {personal.website}
              </span>
            )}
          </div>
        </header>

        {personal.summary && (
          <section className="mb-6">
            <SectionTitle>Summary</SectionTitle>
            <p className="text-sm leading-relaxed text-neutral-700">{personal.summary}</p>
          </section>
        )}

        {experience.some((e) => e.company || e.role) && (
          <section className="mb-6">
            <SectionTitle>Experience</SectionTitle>
            <div className="flex flex-col gap-4">
              {experience
                .filter((e) => e.company || e.role)
                .map((exp) => (
                  <div key={exp.id}>
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="text-sm font-semibold text-neutral-900">{exp.role || "Role"}</h3>
                      <span className="shrink-0 text-xs text-neutral-500">
                        {dateRange(exp.startDate, exp.endDate, exp.current)}
                      </span>
                    </div>
                    <p className="text-sm text-neutral-600">
                      {exp.company}
                      {exp.location && <span className="text-neutral-400"> · {exp.location}</span>}
                    </p>
                    {exp.description && (
                      <p className="mt-1.5 text-sm leading-relaxed text-neutral-700">{exp.description}</p>
                    )}
                  </div>
                ))}
            </div>
          </section>
        )}

        {education.some((e) => e.school || e.degree) && (
          <section className="mb-6">
            <SectionTitle>Education</SectionTitle>
            <div className="flex flex-col gap-4">
              {education
                .filter((e) => e.school || e.degree)
                .map((edu) => (
                  <div key={edu.id}>
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="text-sm font-semibold text-neutral-900">{edu.school || "School"}</h3>
                      <span className="shrink-0 text-xs text-neutral-500">{dateRange(edu.startDate, edu.endDate)}</span>
                    </div>
                    <p className="text-sm text-neutral-600">{[edu.degree, edu.field].filter(Boolean).join(", ")}</p>
                    {edu.description && (
                      <p className="mt-1.5 text-sm leading-relaxed text-neutral-700">{edu.description}</p>
                    )}
                  </div>
                ))}
            </div>
          </section>
        )}

        {skills.length > 0 && (
          <section>
            <SectionTitle>Skills</SectionTitle>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-md bg-neutral-100 px-2.5 py-1 text-xs font-medium text-neutral-700"
                >
                  {skill}
                </span>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
