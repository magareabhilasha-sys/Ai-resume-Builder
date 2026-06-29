"use client"

import { Check } from "lucide-react"
import { STEPS } from "@/lib/resume-types"
import { cn } from "@/lib/utils"

type Props = {
  current: number
  onSelect: (index: number) => void
}

export function StepIndicator({ current, onSelect }: Props) {
  return (
    <nav aria-label="Resume sections">
      <ol className="flex items-center gap-1">
        {STEPS.map((step, index) => {
          const isDone = index < current
          const isActive = index === current
          return (
            <li key={step.id} className="flex flex-1 items-center gap-1">
              <button
                type="button"
                onClick={() => onSelect(index)}
                className="group flex flex-1 flex-col items-start gap-1.5 text-left"
                aria-current={isActive ? "step" : undefined}
              >
                <span className="flex items-center gap-2">
                  <span
                    className={cn(
                      "flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold transition-colors",
                      isActive && "bg-primary text-primary-foreground",
                      isDone && "bg-primary/15 text-primary",
                      !isActive && !isDone && "bg-muted text-muted-foreground",
                    )}
                  >
                    {isDone ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : index + 1}
                  </span>
                </span>
                <span
                  className={cn(
                    "hidden text-xs font-medium transition-colors sm:block",
                    isActive ? "text-foreground" : "text-muted-foreground group-hover:text-foreground",
                  )}
                >
                  {step.label}
                </span>
              </button>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
