export type PersonalInfo = {
  fullName: string
  title: string
  email: string
  phone: string
  location: string
  website: string
  summary: string
}

export type Education = {
  id: string
  school: string
  degree: string
  field: string
  startDate: string
  endDate: string
  description: string
}

export type Experience = {
  id: string
  company: string
  role: string
  location: string
  startDate: string
  endDate: string
  current: boolean
  description: string
}

export type ResumeData = {
  personal: PersonalInfo
  education: Education[]
  experience: Experience[]
  skills: string[]
}

export const emptyEducation = (): Education => ({
  id: crypto.randomUUID(),
  school: "",
  degree: "",
  field: "",
  startDate: "",
  endDate: "",
  description: "",
})

export const emptyExperience = (): Experience => ({
  id: crypto.randomUUID(),
  company: "",
  role: "",
  location: "",
  startDate: "",
  endDate: "",
  current: false,
  description: "",
})

export const initialResume: ResumeData = {
  personal: {
    fullName: "Alex Morgan",
    title: "Senior Product Designer",
    email: "alex.morgan@email.com",
    phone: "(415) 555-0192",
    location: "San Francisco, CA",
    website: "alexmorgan.design",
    summary:
      "Product designer with 8+ years crafting intuitive, accessible digital experiences for high-growth startups. Passionate about turning complex problems into clean, human-centered solutions.",
  },
  education: [
    {
      id: "edu-1",
      school: "University of California, Berkeley",
      degree: "B.A.",
      field: "Cognitive Science",
      startDate: "2012",
      endDate: "2016",
      description: "Focus on human-computer interaction and visual design.",
    },
  ],
  experience: [
    {
      id: "exp-1",
      company: "Northwind Labs",
      role: "Senior Product Designer",
      location: "San Francisco, CA",
      startDate: "2020",
      endDate: "",
      current: true,
      description:
        "Lead designer for the core platform. Drove a redesign that lifted activation by 32% and mentored a team of 4 designers.",
    },
  ],
  skills: ["Product Design", "Figma", "Design Systems", "Prototyping", "User Research", "Accessibility"],
}

export const STEPS = [
  { id: "personal", label: "Personal Info" },
  { id: "education", label: "Education" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
] as const
