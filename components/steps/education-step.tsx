"use client"

import { GraduationCap, Plus, Trash2 } from "lucide-react"
import { type Education, emptyEducation } from "@/lib/resume-types"
import { Field, TextInput, TextArea } from "@/components/form-fields"

type Props = {
  value: Education[]
  onChange: (value: Education[]) => void
}

export function EducationStep({ value, onChange }: Props) {
  const update = (id: string, patch: Partial<Education>) =>
    onChange(value.map((item) => (item.id === id ? { ...item, ...patch } : item)))
  const remove = (id: string) => onChange(value.filter((item) => item.id !== id))
  const add = () => onChange([...value, emptyEducation()])

  return (
    <div className="flex flex-col gap-4">
      {value.length === 0 && (
        <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed border-border py-10 text-center">
          <GraduationCap className="h-6 w-6 text-muted-foreground" aria-hidden="true" />
          <p className="text-sm text-muted-foreground">No education added yet.</p>
        </div>
      )}

      {value.map((item, index) => (
        <div key={item.id} className="rounded-xl border border-border bg-card p-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Education {index + 1}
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
            <Field label="School">
              <TextInput
                value={item.school}
                onChange={(e) => update(item.id, { school: e.target.value })}
                placeholder="University name"
              />
            </Field>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="Degree">
                <TextInput
                  value={item.degree}
                  onChange={(e) => update(item.id, { degree: e.target.value })}
                  placeholder="B.Sc."
                />
              </Field>
              <Field label="Field of study">
                <TextInput
                  value={item.field}
                  onChange={(e) => update(item.id, { field: e.target.value })}
                  placeholder="Computer Science"
                />
              </Field>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="Start year">
                <TextInput
                  value={item.startDate}
                  onChange={(e) => update(item.id, { startDate: e.target.value })}
                  placeholder="2018"
                />
              </Field>
              <Field label="End year">
                <TextInput
                  value={item.endDate}
                  onChange={(e) => update(item.id, { endDate: e.target.value })}
                  placeholder="2022"
                />
              </Field>
            </div>
            <Field label="Description">
              <TextArea
                value={item.description}
                onChange={(e) => update(item.id, { description: e.target.value })}
                placeholder="Notable achievements, honors, or focus areas."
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
        Add education
      </button>
    </div>
  )
}
