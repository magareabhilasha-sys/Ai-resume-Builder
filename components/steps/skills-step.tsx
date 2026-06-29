"use client"

import { type KeyboardEvent, useState } from "react"
import { Plus, X } from "lucide-react"
import { TextInput } from "@/components/form-fields"

type Props = {
  value: string[]
  onChange: (value: string[]) => void
}

export function SkillsStep({ value, onChange }: Props) {
  const [draft, setDraft] = useState("")

  const addSkill = () => {
    const trimmed = draft.trim()
    if (!trimmed || value.includes(trimmed)) {
      setDraft("")
      return
    }
    onChange([...value, trimmed])
    setDraft("")
  }

  const remove = (skill: string) => onChange(value.filter((s) => s !== skill))

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault()
      addSkill()
    }
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-1.5">
        <label htmlFor="skill" className="text-sm font-medium text-foreground">
          Add a skill
        </label>
        <div className="flex gap-2">
          <TextInput
            id="skill"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="e.g. TypeScript, then press Enter"
          />
          <button
            type="button"
            onClick={addSkill}
            className="flex shrink-0 items-center gap-1 rounded-lg bg-primary px-3 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            Add
          </button>
        </div>
        <p className="text-xs text-muted-foreground">Press Enter or comma to add. Click a skill to remove it.</p>
      </div>

      {value.length > 0 ? (
        <div className="flex flex-wrap gap-2">
          {value.map((skill) => (
            <button
              key={skill}
              type="button"
              onClick={() => remove(skill)}
              className="group flex items-center gap-1.5 rounded-full border border-border bg-accent px-3 py-1.5 text-sm text-accent-foreground transition-colors hover:border-destructive/40 hover:bg-destructive/10 hover:text-destructive"
            >
              {skill}
              <X className="h-3.5 w-3.5 opacity-50 transition-opacity group-hover:opacity-100" aria-hidden="true" />
            </button>
          ))}
        </div>
      ) : (
        <p className="rounded-xl border border-dashed border-border py-10 text-center text-sm text-muted-foreground">
          No skills added yet.
        </p>
      )}
    </div>
  )
}
