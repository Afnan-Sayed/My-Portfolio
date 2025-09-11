import { GraduationCap } from "lucide-react"

export function EducationSection() {
  const education = {
    year: "2022–Present (Expected Graduation 2026)",
    title: "Senior Software Engineering Student",
    company: "Cairo University",
    description: "Pursuing my studies in software engineering",
    icon: <GraduationCap className="h-5 w-5" />,
  }

  return (
    <section id="education" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12 text-foreground">Education</h2>

        <div className="bg-card rounded-lg p-6 shadow-lg border">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
              {education.icon}
            </div>
            <div className="flex-1">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                <h3 className="text-xl font-semibold text-foreground">{education.title}</h3>
                <span className="text-sm text-muted-foreground mt-1 sm:mt-0">{education.year}</span>
              </div>
              <p className="text-primary font-medium mb-2">{education.company}</p>
              <p className="text-muted-foreground">{education.description}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
