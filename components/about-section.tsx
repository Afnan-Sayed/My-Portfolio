"use client"

import { useEffect, useState, useRef } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Brain, Heart, Target, Users, Lightbulb, Award, Calendar, MapPin, GraduationCap, Briefcase } from "lucide-react"

export function AboutSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [typewriterText, setTypewriterText] = useState("")
  const sectionRef = useRef<HTMLElement>(null)

  const fullText =
    "Through my training at DEPI, I've built a robust foundation in backend and frontend development using C#, .NET, and ASP.NET, complemented by self-taught Java and Spring Boot applied to impactful projects. My training at NTI as an AWS Cloud Architect Trainee has deepened my expertise in designing scalable, cloud-native solutions and AWS infrastructure."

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

  useEffect(() => {
    if (isVisible) {
      let index = 0
      const timer = setInterval(() => {
        if (index <= fullText.length) {
          setTypewriterText(fullText.slice(0, index))
          index++
        } else {
          clearInterval(timer)
        }
      }, 50)

      return () => clearInterval(timer)
    }
  }, [isVisible])

  const timeline = [
    {
      year: "2025 (June–Present)",
      title: "Trainee at DEPI",
      company: "Full-Stack .NET Web Development",
      description: "Building robust foundation in backend and frontend development using C#, .NET, and ASP.NET.",
      icon: <GraduationCap className="h-5 w-5" />,
    },
    {
      year: "2025 (July–August)",
      title: "AWS Cloud Architect Trainee",
      company: "NTI",
      description: "Deepened expertise in designing scalable, cloud-native solutions and AWS infrastructure.",
      icon: <Award className="h-5 w-5" />,
    },
    {
      year: "2025 (July–August)",
      title: "Trainee",
      company: "CIB",
      description: "Gained experience in enterprise-level banking solutions and financial software development.",
      icon: <Briefcase className="h-5 w-5" />,
    },
    {
      year: "2022–Present (Expected Graduation 2026)",
      title: "Senior Software Engineering Student",
      company: "Cairo University",
      description: "Pursuing advanced studies in software engineering with focus on system design and architecture.",
      icon: <GraduationCap className="h-5 w-5" />,
    },
  ]

  const uniquePoints = [
    {
      icon: <Brain className="h-8 w-8 text-secondary" />,
      title: "Innovative Problem-Solver",
      description: "I approach challenges with creative thinking and systematic analysis to deliver optimal solutions.",
    },
    {
      icon: <Users className="h-8 w-8 text-secondary" />,
      title: "Collaborative Leader",
      description: "I blend technical expertise with emotional intelligence to build meaningful team connections.",
    },
    {
      icon: <Target className="h-8 w-8 text-secondary" />,
      title: "Impact-Driven Developer",
      description: "I focus on creating solutions that are not only technically solid but also make a real difference.",
    },
    {
      icon: <Lightbulb className="h-8 w-8 text-secondary" />,
      title: "Continuous Learner",
      description:
        "I'm constantly experimenting with new technologies and applying AI to enhance development processes.",
    },
  ]

  const funFacts = [
    { label: "Avid reader of tech blogs to stay ahead of industry trends", value: "Daily" },
    { label: "Completed projects, both independently and with teams", value: "20+" },
    { label: "Technologies Mastered", value: "15+" },
    { label: "GitHub Commits This Year", value: "500+" },
  ]

  return (
    <section ref={sectionRef} id="about" className="py-20 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2
            className={`text-4xl md:text-5xl font-bold text-primary mb-6 font-[family-name:var(--font-space-grotesk)] transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            About Me
          </h2>
          <div
            className={`text-xl md:text-2xl text-gray-800 dark:text-gray-200 font-semibold min-h-[2rem] transition-all duration-1000 delay-300 ${
              isVisible ? "opacity-100" : "opacity-0"
            }`}
          >
            {typewriterText}
            <span className="animate-pulse text-cyan-500">|</span>
          </div>
        </div>

        {/* Personal Introduction */}
        <div
          className={`mb-20 transition-all duration-1000 delay-500 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <Card className="bg-background/50 backdrop-blur-sm border-secondary/20">
            <CardContent className="p-8 md:p-12">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div className="space-y-6">
                  <h3 className="text-2xl font-bold text-primary font-[family-name:var(--font-space-grotesk)]">
                    My Journey
                  </h3>
                  <p className="text-lg text-foreground leading-relaxed font-[family-name:var(--font-dm-sans)]">
                    Through my training at DEPI, I've built a robust foundation in backend and frontend development
                    using C#, .NET, and ASP.NET, complemented by self-taught Java and Spring Boot applied to impactful
                    projects. My training at NTI as an AWS Cloud Architect Trainee has deepened my expertise in
                    designing scalable, cloud-native solutions and AWS infrastructure.
                  </p>
                  <p className="text-lg text-foreground leading-relaxed font-[family-name:var(--font-dm-sans)]">
                    I'm continuously learning and experimenting with new technologies, applying AI to enhance
                    development processes. What differentiates me is my ability to blend technical skills with emotional
                    intelligence, creating meaningful connections and lasting results while working in a team.
                  </p>
                  <div className="flex items-center space-x-4 text-muted-foreground">
                    <MapPin className="h-5 w-5" />
                    <span>Cairo, Egypt</span>
                    <Calendar className="h-5 w-5 ml-4" />
                    <span>Available for opportunities</span>
                  </div>
                </div>
                <div className="relative">
                  <div className="aspect-square bg-gradient-to-br from-secondary/20 to-accent/20 rounded-2xl p-8 flex items-center justify-center">
                    <div className="text-center space-y-4">
                      <div className="text-4xl font-bold text-primary">3+</div>
                      <div className="text-sm text-muted-foreground">Years of Experience</div>
                      <div className="text-4xl font-bold text-secondary">15+</div>
                      <div className="text-sm text-muted-foreground">Technologies</div>
                      <div className="text-4xl font-bold text-accent">25+</div>
                      <div className="text-sm text-muted-foreground">Projects</div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Career Timeline */}
        <div
          className={`mb-20 transition-all duration-1000 delay-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h3 className="text-3xl font-bold text-primary mb-12 text-center font-[family-name:var(--font-space-grotesk)]">
            Career Timeline
          </h3>
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-secondary to-accent"></div>

            <div className="space-y-12">
              {timeline.map((item, index) => (
                <div
                  key={index}
                  className={`relative flex items-center ${index % 2 === 0 ? "justify-start" : "justify-end"}`}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-secondary rounded-full border-4 border-background z-10"></div>

                  {/* Content Card */}
                  <Card
                    className={`w-full md:w-5/12 ${index % 2 === 0 ? "md:mr-auto" : "md:ml-auto"} hover:shadow-lg transition-all duration-300 transform hover:scale-105`}
                  >
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <div className="p-2 bg-secondary/10 rounded-lg">{item.icon}</div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <Badge variant="secondary" className="text-xs">
                              {item.year}
                            </Badge>
                          </div>
                          <h4 className="font-semibold text-lg text-primary mb-1">{item.title}</h4>
                          <p className="text-secondary font-medium mb-2">{item.company}</p>
                          <p className="text-sm text-muted-foreground">{item.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Unique Selling Points */}
        <div
          className={`mb-20 transition-all duration-1000 delay-900 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h3 className="text-3xl font-bold text-primary mb-12 text-center font-[family-name:var(--font-space-grotesk)]">
            What Makes Me Different
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {uniquePoints.map((point, index) => (
              <Card
                key={index}
                className="group hover:shadow-xl hover:shadow-secondary/10 transition-all duration-500 transform hover:scale-105 hover:-translate-y-2"
              >
                <CardContent className="p-6 text-center space-y-4">
                  <div className="flex justify-center">
                    <div className="p-4 rounded-full bg-secondary/10 group-hover:bg-secondary/20 transition-colors">
                      {point.icon}
                    </div>
                  </div>
                  <h4 className="font-semibold text-lg text-foreground group-hover:text-secondary transition-colors">
                    {point.title}
                  </h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">{point.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Fun Facts */}
        <div
          className={`transition-all duration-1000 delay-1100 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <Card className="bg-gradient-to-r from-primary/5 to-secondary/5 border-secondary/20">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-primary mb-8 text-center font-[family-name:var(--font-space-grotesk)]">
                Fun Facts & Values
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {funFacts.map((fact, index) => (
                  <div key={index} className="text-center space-y-2">
                    <div className="text-3xl font-bold text-secondary">{fact.value}</div>
                    <div className="text-sm text-muted-foreground">{fact.label}</div>
                  </div>
                ))}
              </div>
              <div className="mt-8 text-center">
                <p className="text-lg text-foreground font-medium">
                  <Heart className="inline h-5 w-5 text-accent mr-2" />
                  Passionate about clean code, innovative solutions, and making technology accessible to everyone.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
