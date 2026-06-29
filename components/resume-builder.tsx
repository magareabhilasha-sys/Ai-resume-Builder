"use client"

import { useState } from "react"
import { ArrowLeft, ArrowRight, Eye, FileText, Sparkles, X } from "lucide-react"
import { initialResume, STEPS, type ResumeData } from "@/lib/resume-types"
import { StepIndicator } from "@/components/step-indicator"
import { PersonalInfoStep } from "@/components/steps/personal-info-step"
import { EducationStep } from "@/components/steps/education-step"
import { ExperienceStep } from "@/components/steps/experience-step"
import { SkillsStep } from "@/components/steps/skills-step"
import { ResumePreview } from "@/components/resume-preview"

export function ResumeBuilder() {
  const [data, setData] = useState<ResumeData>(initialResume)
  const [step, setStep] = useState(0)
  const [mobilePreview, setMobilePreview] = useState(false)

  const isFirst = step === 0
  const isLast = step === STEPS.length - 1

  return (
    <div className="flex h-dvh flex-col bg-background">
      {/* Top bar */}
      <header className="flex items-center justify-between border-b border-border bg-card/80 px-4 py-3 backdrop-blur sm:px-6">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <FileText className="h-4 w-4" aria-hidden="true" />
          </span>
          <div className="leading-tight">
            <p className="text-sm font-semibold text-foreground">Résumé Studio</p>
            <p className="hidden text-xs text-muted-foreground sm:block">AI-assisted resume builder</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setMobilePreview(true)}
          className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-sm font-medium text-foreground transition-colors hover:bg-accent hover:text-accent-foreground lg:hidden"
        >
          <Eye className="h-4 w-4" aria-hidden="true" />
          Preview
        </button>
      </header>

      {/* Split screen */}
      <div className="grid min-h-0 flex-1 grid-cols-1 lg:grid-cols-2">
        {/* Left: form */}
        <section className="flex min-h-0 flex-col border-r border-border" aria-label="Resume editor">
          <div className="border-b border-border px-4 py-4 sm:px-8">
            <StepIndicator current={step} onSelect={setStep} />
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto px-4 py-6 sm:px-8">
            <div className="mx-auto max-w-2xl">
              <div className="mb-5 flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-primary" aria-hidden="true" />
                <h1 className="text-lg font-semibold text-foreground">{STEPS[step].label}</h1>
              </div>

              {step === 0 && (
                <PersonalInfoStep value={data.personal} onChange={(personal) => setData({ ...data, personal })} />
              )}
              {step === 1 && (
                <EducationStep value={data.education} onChange={(education) => setData({ ...data, education })} />
              )}
              {step === 2 && (
                <ExperienceStep value={data.experience} onChange={(experience) => setData({ ...data, experience })} />
              )}
              {step === 3 && <SkillsStep value={data.skills} onChange={(skills) => setData({ ...data, skills })} />}
            </div>
          </div>

          {/* Footer nav */}
          <div className="flex items-center justify-between gap-3 border-t border-border bg-card px-4 py-3 sm:px-8">
            <button
              type="button"
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              disabled={isFirst}
              className="flex items-center gap-1.5 rounded-lg border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent hover:text-accent-foreground disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back
            </button>
            <span className="text-xs text-muted-foreground">
              Step {step + 1} of {STEPS.length}
            </span>
            <button
              type="button"
              onClick={() => setStep((s) => Math.min(STEPS.length - 1, s + 1))}
              disabled={isLast}
              className="flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </section>

        {/* Right: live preview (desktop) */}
        <section className="hidden min-h-0 overflow-y-auto bg-muted/40 p-8 lg:block" aria-label="Resume preview">
          <ResumePreview data={data} />
        </section>
      </div>

      {/* Mobile preview overlay */}
      {mobilePreview && (
        <div className="fixed inset-0 z-50 flex flex-col bg-muted/95 backdrop-blur lg:hidden">
          <div className="flex items-center justify-between border-b border-border bg-card px-4 py-3">
            <p className="text-sm font-semibold text-foreground">Preview</p>
            <button
              type="button"
              onClick={() => setMobilePreview(false)}
              className="flex h-8 w-8 items-center justify-center rounded-lg text-foreground transition-colors hover:bg-accent"
              aria-label="Close preview"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-4">
            <ResumePreview data={data} />
          </div>
        </div>
      )}
    </div>
  )
}
