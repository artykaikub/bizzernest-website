"use client"

import { Badge } from "@/components/ui/badge"
import { useState, useEffect } from "react"

const technologies = {
  "Frontend Development": [
    { name: "React", icon: "⚛️" },
    { name: "Next.js", icon: "▲" },
    { name: "TypeScript", icon: "TS" },
    { name: "Tailwind CSS", icon: "🎨" },
    { name: "Vue.js", icon: "V" },
    { name: "Angular", icon: "A" },
  ],
  "Backend Development": [
    { name: "Node.js", icon: "🟢" },
    { name: "Python", icon: "🐍" },
    { name: "Express", icon: "E" },
    { name: "FastAPI", icon: "⚡" },
    { name: "PostgreSQL", icon: "🐘" },
    { name: "MongoDB", icon: "🍃" },
  ],
  "Mobile Development": [
    { name: "React Native", icon: "📱" },
    { name: "Flutter", icon: "🦋" },
    { name: "Swift", icon: "🍎" },
    { name: "Kotlin", icon: "K" },
    { name: "Expo", icon: "⚡" },
    { name: "Firebase", icon: "🔥" },
  ],
  "Cloud & DevOps": [
    { name: "AWS", icon: "☁️" },
    { name: "Vercel", icon: "▲" },
    { name: "Docker", icon: "🐳" },
    { name: "Kubernetes", icon: "⚙️" },
    { name: "GitHub Actions", icon: "🚀" },
    { name: "Terraform", icon: "🏗️" },
  ],
}

export function TechSection() {
  const [visibleCategories, setVisibleCategories] = useState<string[]>([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const category = entry.target.getAttribute("data-category")
            if (category && !visibleCategories.includes(category)) {
              setVisibleCategories((prev) => [...prev, category])
            }
          }
        })
      },
      { threshold: 0.1 },
    )

    const categoryElements = document.querySelectorAll("[data-category]")
    categoryElements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [visibleCategories])

  return (
    <section id="tech" className="py-24 bg-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-balance">Our Technology Stack</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            We leverage modern technologies and proven frameworks to deliver robust, scalable solutions
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:gap-12">
          {Object.entries(technologies).map(([category, techs], categoryIndex) => (
            <div key={category} className="group" data-category={category}>
              <div
                className={`
                bg-card/50 backdrop-blur-sm border border-border/50 rounded-2xl p-8
                transition-all duration-700 ease-out hover:bg-card/70 hover:border-border/70
                ${visibleCategories.includes(category) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}
              `}
              >
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-semibold text-foreground mb-2">{category}</h3>
                  <div className="w-16 h-0.5 bg-muted-foreground/30 mx-auto rounded-full"></div>
                </div>

                <div className="flex flex-wrap justify-center gap-3">
                  {techs.map((tech, techIndex) => (
                    <div
                      key={tech.name}
                      className={`
                        transition-all duration-500 ease-out
                        ${
                          visibleCategories.includes(category) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                        }
                      `}
                      style={{
                        transitionDelay: visibleCategories.includes(category) ? `${techIndex * 80}ms` : "0ms",
                      }}
                    >
                      <Badge
                        variant="outline"
                        className="
                          px-4 py-2 text-sm font-medium
                          bg-background/60 border-border/60
                          text-foreground/80
                          hover:bg-muted/80 hover:border-border
                          hover:text-foreground hover:scale-105
                          transition-all duration-300 ease-out
                          cursor-default
                        "
                      >
                        <span className="mr-2 opacity-70">{tech.icon}</span>
                        {tech.name}
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Our diverse technology stack enables us to choose the right tools for each project, ensuring optimal
            performance and maintainability.
          </p>
        </div>
      </div>
    </section>
  )
}
