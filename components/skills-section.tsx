"use client"

import type React from "react"

import { useEffect, useState, useRef } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Code2,
  Database,
  Globe,
  Server,
  Users,
  Lightbulb,
  Target,
  MessageSquare,
  GitBranch,
  Terminal,
  Layers,
  Zap,
  ChevronDown,
  ChevronUp,
} from "lucide-react"

interface Skill {
  name: string
  icon: React.ReactNode
  description?: string
  projects?: string[]
}

interface SkillCategory {
  title: string
  skills: Skill[]
  color: string
}

export function SkillsSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [activeCategory, setActiveCategory] = useState("Technical")
  const [expandedSkill, setExpandedSkill] = useState<string | null>(null)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const skillCategories: SkillCategory[] = [
    {
      title: "Technical Skills",
      color: "text-secondary",
      skills: [
        {
          name: "Java",
          icon: <Code2 className="h-6 w-6" />,
          description: "Object-oriented programming with enterprise-level application development",
        },
        {
          name: "C#",
          icon: <Code2 className="h-6 w-6" />,
          description: "Microsoft .NET framework development and ASP.NET applications",
        },
        {
          name: "C++",
          icon: <Terminal className="h-6 w-6" />,
          description: "System programming and performance-critical applications",
        },
        {
          name: "Python",
          icon: <Terminal className="h-6 w-6" />,
          description: "Data analysis, automation, and backend development",
        },
        {
          name: "HTML/CSS",
          icon: <Globe className="h-6 w-6" />,
          description: "Modern web markup and styling with responsive design",
        },
        {
          name: "JavaScript",
          icon: <Globe className="h-6 w-6" />,
          description: "Dynamic web applications and modern ES6+ features",
        },
        {
          name: "SQL",
          icon: <Database className="h-6 w-6" />,
          description: "Database querying, design, and optimization",
        },
        {
          name: "Design Patterns",
          icon: <Layers className="h-6 w-6" />,
          description: "Software architecture patterns and best practices",
        },
        {
          name: "SOLID Principles",
          icon: <Target className="h-6 w-6" />,
          description: "Object-oriented design principles for maintainable code",
        },
        {
          name: "OOP",
          icon: <Code2 className="h-6 w-6" />,
          description: "Object-oriented programming concepts and implementation",
        },
        {
          name: "Algorithms & Data Structures",
          icon: <Lightbulb className="h-6 w-6" />,
          description: "Efficient problem-solving and computational thinking",
        },
        {
          name: "Debugging and Testing",
          icon: <Zap className="h-6 w-6" />,
          description: "Code quality assurance and systematic debugging approaches",
        },
        {
          name: "Linux",
          icon: <Terminal className="h-6 w-6" />,
          description: "Unix/Linux system administration and command-line proficiency",
        },
        {
          name: "Bash",
          icon: <Terminal className="h-6 w-6" />,
          description: "Shell scripting and automation in Unix environments",
        },
        {
          name: "JUnit",
          icon: <Zap className="h-6 w-6" />,
          description: "Unit testing framework for Java applications",
        },
        {
          name: "MS SQL Server",
          icon: <Database className="h-6 w-6" />,
          description: "Microsoft SQL Server database management and development",
        },
        {
          name: "MySQL",
          icon: <Database className="h-6 w-6" />,
          description: "Open-source relational database management",
        },
        {
          name: "Database Design",
          icon: <Database className="h-6 w-6" />,
          description: "Relational database modeling and normalization",
        },
      ],
    },
    {
      title: "Frameworks and Tools",
      color: "text-accent",
      skills: [
        {
          name: "Microsoft .NET",
          icon: <Server className="h-6 w-6" />,
          description: "Full-stack development with .NET framework and ASP.NET",
        },
        {
          name: "Spring Boot",
          icon: <Server className="h-6 w-6" />,
          description: "Java-based enterprise application development framework",
        },
        {
          name: "JavaEE",
          icon: <Server className="h-6 w-6" />,
          description: "Enterprise Java development with JEE specifications",
        },
        {
          name: "Git & GitHub",
          icon: <GitBranch className="h-6 w-6" />,
          description: "Version control and collaborative development workflows",
        },
        {
          name: "Postman",
          icon: <Globe className="h-6 w-6" />,
          description: "API testing and development tool for REST services",
        },
        {
          name: "Jira",
          icon: <Target className="h-6 w-6" />,
          description: "Project management and issue tracking for agile teams",
        },
        {
          name: "Node.js",
          icon: <Server className="h-6 w-6" />,
          description: "Server-side JavaScript runtime for scalable applications",
        },
      ],
    },
    {
      title: "Soft Skills",
      color: "text-primary",
      skills: [
        {
          name: "Attention to Detail",
          icon: <Target className="h-6 w-6" />,
          description: "Meticulous approach to code quality and project requirements",
        },
        {
          name: "Analytical Thinking",
          icon: <Lightbulb className="h-6 w-6" />,
          description: "Systematic problem analysis and solution development",
        },
        {
          name: "Problem-Solving",
          icon: <Lightbulb className="h-6 w-6" />,
          description: "Creative and efficient resolution of technical challenges",
        },
        {
          name: "Presentation Skills",
          icon: <MessageSquare className="h-6 w-6" />,
          description: "Clear communication of technical concepts to diverse audiences",
        },
        {
          name: "Team Collaboration",
          icon: <Users className="h-6 w-6" />,
          description: "Effective collaboration in both on-site and remote environments",
        },
        {
          name: "Time Management",
          icon: <Target className="h-6 w-6" />,
          description: "Efficient project planning and deadline management",
        },
        {
          name: "Communication Skills",
          icon: <MessageSquare className="h-6 w-6" />,
          description: "Clear technical and interpersonal communication",
        },
        {
          name: "Eagerness to Learn",
          icon: <Lightbulb className="h-6 w-6" />,
          description: "Continuous learning and adaptation to new technologies",
        },
      ],
    },
  ]

  const handleSkillClick = (skillName: string) => {
    setExpandedSkill(expandedSkill === skillName ? null : skillName)
  }

  const currentCategory = skillCategories.find((cat) => cat.title === activeCategory)

  return (
    <section ref={sectionRef} id="skills" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2
            className={`text-4xl md:text-5xl font-bold text-primary mb-6 font-[family-name:var(--font-space-grotesk)] transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            Skills & Expertise
          </h2>
          <p
            className={`text-xl text-gray-700 dark:text-gray-300 max-w-3xl mx-auto font-[family-name:var(--font-dm-sans)] transition-all duration-1000 delay-300 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            A comprehensive overview of my technical abilities, tools, and soft skills developed through hands-on
            experience and continuous learning.
          </p>
        </div>

        {/* Category Tabs */}
        <div
          className={`flex flex-wrap justify-center gap-4 mb-12 transition-all duration-1000 delay-500 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {skillCategories.map((category) => (
            <Button
              key={category.title}
              variant={activeCategory === category.title ? "default" : "outline"}
              size="lg"
              onClick={() => setActiveCategory(category.title)}
              className={`px-6 py-3 transition-all duration-300 ${
                activeCategory === category.title
                  ? "bg-secondary text-secondary-foreground shadow-lg"
                  : "hover:bg-secondary/10 hover:border-secondary"
              }`}
            >
              {category.title}
            </Button>
          ))}
        </div>

        {/* Skills Grid */}
        {currentCategory && (
          <div
            className={`grid md:grid-cols-2 lg:grid-cols-3 gap-6 transition-all duration-1000 delay-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            {currentCategory.skills.map((skill, index) => (
              <Card
                key={skill.name}
                className={`group cursor-pointer hover:shadow-xl hover:shadow-secondary/10 transition-all duration-500 transform hover:scale-105 ${
                  expandedSkill === skill.name ? "ring-2 ring-secondary" : ""
                }`}
                onClick={() => handleSkillClick(skill.name)}
              >
                <CardContent className="p-6 space-y-4">
                  {/* Skill Header */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div
                        className={`p-2 rounded-lg bg-secondary/10 group-hover:bg-secondary/20 transition-colors ${currentCategory.color}`}
                      >
                        {skill.icon}
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg text-foreground group-hover:text-secondary transition-colors">
                          {skill.name}
                        </h3>
                      </div>
                    </div>
                    {expandedSkill === skill.name ? (
                      <ChevronUp className="h-5 w-5 text-secondary" />
                    ) : (
                      <ChevronDown className="h-5 w-5 text-gray-600 dark:text-gray-400" />
                    )}
                  </div>

                  {/* Expanded Content */}
                  {expandedSkill === skill.name && (
                    <div className="space-y-4 animate-in slide-in-from-top-2 duration-300">
                      {skill.description && (
                        <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">{skill.description}</p>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Skills Summary */}
        <div
          className={`mt-16 transition-all duration-1000 delay-900 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <Card className="bg-gradient-to-r from-secondary/5 to-accent/5 border-secondary/20">
            <CardContent className="p-8 text-center">
              <h3 className="text-2xl font-bold text-primary mb-4 font-[family-name:var(--font-space-grotesk)]">
                Continuous Learning Journey
              </h3>
              <p className="text-lg text-foreground mb-6 max-w-3xl mx-auto font-[family-name:var(--font-dm-sans)]">
                I believe in staying current with technology trends and continuously expanding my skill set. Currently
                exploring AI integration in development workflows and advanced cloud architecture patterns.
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-secondary">15+</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Technologies</div>
                </div>
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-accent">3+</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Years Experience</div>
                </div>
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-primary">25+</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Projects</div>
                </div>
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-secondary">10+</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Certifications</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
