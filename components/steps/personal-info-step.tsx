"use client"

import type { PersonalInfo } from "@/lib/resume-types"
import { Field, TextInput, TextArea } from "@/components/form-fields"

type Props = {
  value: PersonalInfo
  onChange: (value: PersonalInfo) => void
}

export function PersonalInfoStep({ value, onChange }: Props) {
  const set = <K extends keyof PersonalInfo>(key: K, v: PersonalInfo[K]) => onChange({ ...value, [key]: v })

  return (
    <div className="flex flex-col gap-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field label="Full name" htmlFor="fullName">
          <TextInput
            id="fullName"
            value={value.fullName}
            onChange={(e) => set("fullName", e.target.value)}
            placeholder="Jane Doe"
          />
        </Field>
        <Field label="Professional title" htmlFor="title">
          <TextInput
            id="title"
            value={value.title}
            onChange={(e) => set("title", e.target.value)}
            placeholder="Product Designer"
          />
        </Field>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field label="Email" htmlFor="email">
          <TextInput
            id="email"
            type="email"
            value={value.email}
            onChange={(e) => set("email", e.target.value)}
            placeholder="jane@email.com"
          />
        </Field>
        <Field label="Phone" htmlFor="phone">
          <TextInput
            id="phone"
            value={value.phone}
            onChange={(e) => set("phone", e.target.value)}
            placeholder="(555) 000-0000"
          />
        </Field>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field label="Location" htmlFor="location">
          <TextInput
            id="location"
            value={value.location}
            onChange={(e) => set("location", e.target.value)}
            placeholder="City, Country"
          />
        </Field>
        <Field label="Website" htmlFor="website">
          <TextInput
            id="website"
            value={value.website}
            onChange={(e) => set("website", e.target.value)}
            placeholder="yoursite.com"
          />
        </Field>
      </div>

      <Field label="Professional summary" htmlFor="summary">
        <TextArea
          id="summary"
          value={value.summary}
          onChange={(e) => set("summary", e.target.value)}
          placeholder="A short paragraph about who you are and what you do."
        />
      </Field>
    </div>
  )
}
