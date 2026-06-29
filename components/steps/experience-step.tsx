"use client"

import { Briefcase, Plus, Trash2 } from "lucide-react"
import { type Experience, emptyExperience } from "@/lib/resume-types"
import { Field, TextInput, TextArea } from "@/components/form-fields"

type Props = {
  value: Experience[]
  onChange: (value: Experience[]) => void
}

export function ExperienceStep({ value, onChange }: Props) {
  const update = (id: string, patch: Partial<Experience>) =>
    onChange(value.map((item) => (item.id === id ? { ...item, ...patch } : item)))
  const remove = (id: string) => onChange(value.filter((item) => item.id !== id))
  const add = () => onChange([...value, emptyExperience()])

  return (
    <div className="flex flex-col gap-4">
      {value.length === 0 && (
        <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed border-border py-10 text-center">
          <Briefcase className="h-6 w-6 text-muted-foreground" aria-hidden="true" />
          <p className="text-sm text-muted-foreground">No experience added yet.</p>
        </div>
      )}

      {value.map((item, index) => (
        <div key={item.id} className="rounded-xl border border-border bg-card p-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Experience {index + 1}
            </span>
            <button
              type="button"
              onClick={() => remove(item.id)}
              className="flex items-center gap-1 rounded-md px-2 py-1 text-xs text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="sr-only sm:not-sr-only">Remove</span>
            </button>
          </div>

          <div className="flex flex-col gap-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="Company">
                <TextInput
                  value={item.company}
                  onChange={(e) => update(item.id, { company: e.target.value })}
                  placeholder="Company name"
                />
              </Field>
              <Field label="Role">
                <TextInput
                  value={item.role}
                  onChange={(e) => update(item.id, { role: e.target.value })}
                  placeholder="Job title"
                />
              </Field>
            </div>
            <Field label="Location">
              <TextInput
                value={item.location}
                onChange={(e) => update(item.id, { location: e.target.value })}
                placeholder="City, Country"
              />
            </Field>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="Start year">
                <TextInput
                  value={item.startDate}
                  onChange={(e) => update(item.id, { startDate: e.target.value })}
                  placeholder="2021"
                />
              </Field>
              <Field label="End year">
                <TextInput
                  value={item.endDate}
                  onChange={(e) => update(item.id, { endDate: e.target.value })}
                  placeholder="2024"
                  disabled={item.current}
                  className={item.current ? "opacity-50" : undefined}
                />
              </Field>
            </div>
            <label className="flex w-fit cursor-pointer items-center gap-2 text-sm text-foreground">
              <input
                type="checkbox"
                checked={item.current}
                onChange={(e) => update(item.id, { current: e.target.checked, endDate: e.target.checked ? "" : item.endDate })}
                className="h-4 w-4 rounded border-input accent-primary"
              />
              I currently work here
            </label>
            <Field label="Description">
              <TextArea
                value={item.description}
                onChange={(e) => update(item.id, { description: e.target.value })}
                placeholder="Describe your impact, responsibilities, and achievements."
              />
            </Field>
          </div>
        </div>
      ))}

      <button
        type="button"
        onClick={add}
        className="flex items-center justify-center gap-2 rounded-lg border border-dashed border-border py-3 text-sm font-medium text-foreground transition-colors hover:border-ring hover:bg-accent hover:text-accent-foreground"
      >
        <Plus className="h-4 w-4" aria-hidden="true" />
        Add experience
      </button>
    </div>
  )
}
