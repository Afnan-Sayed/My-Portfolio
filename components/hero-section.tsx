"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Github, Linkedin, Mail, GraduationCap, Star, Briefcase } from "lucide-react"

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section id="home" className="relative min-h-screen overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-muted">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-secondary/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-primary/10 rounded-full blur-3xl animate-pulse delay-500"></div>
        </div>
      </div>

      <div className="relative z-10 min-h-screen flex items-center justify-center pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-12">
            {/* Profile Image */}
            <div
              className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
            >
              <div className="relative mx-auto w-32 h-32 md:w-40 md:h-40 mb-8">
                <div className="absolute inset-0 bg-gradient-to-r from-secondary to-accent rounded-full animate-spin-slow"></div>
                <div className="absolute inset-1 bg-background rounded-full flex items-center justify-center">
                  <img
                    src="/public/profile.jpg"
                    alt="Afnan Sayed - Professional Headshot"
                    className="w-full h-full rounded-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Main Heading */}
            <div
              className={`space-y-6 transition-all duration-1000 delay-300 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
            >
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground font-[family-name:var(--font-space-grotesk)]">
                Hi, I'm <span className="text-secondary animate-pulse">Afnan Sayed</span>
              </h1>

              <div className="space-y-4">
                <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto font-[family-name:var(--font-dm-sans)] leading-relaxed">
                  Full-Stack .NET Developer & AWS Cloud Architect Trainee
                </p>
                <p className="text-lg md:text-xl text-foreground max-w-3xl mx-auto font-[family-name:var(--font-dm-sans)] leading-relaxed">
                  I craft scalable, user-centric web solutions using C#, .NET, Java, Spring Boot, and AWS cloud
                  technologies, blending technical expertise with a passion for innovation.
                </p>
              </div>

              {/* LinkedIn Integration Placeholder */}
              <div className="flex items-center justify-center space-x-2 text-muted-foreground">
                <Linkedin className="h-5 w-5" />
                <span className="text-sm">
                  Connect with me:
                  <a
                    href="https://www.linkedin.com/in/afnan-sayed-5354a0262/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-secondary hover:text-accent transition-colors ml-1 underline"
                  >
                    LinkedIn Profile
                  </a>
                </span>
              </div>
            </div>

            {/* Call-to-Action Buttons */}
            <div
              className={`flex flex-col sm:flex-row gap-6 justify-center items-center transition-all duration-1000 delay-500 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
            >
              <Button
                size="lg"
                variant="outline"
                className="px-8 py-4 border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-secondary/25 bg-transparent"
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              >
                Get in Touch
              </Button>
            </div>

            <div
              className={`flex flex-col sm:flex-row gap-4 justify-center items-center transition-all duration-1000 delay-600 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
            >
              <Button
                size="sm"
                variant="ghost"
                className="flex items-center gap-2 text-muted-foreground hover:text-foreground hover:bg-muted transition-all duration-300"
                onClick={() => document.getElementById("education")?.scrollIntoView({ behavior: "smooth" })}
              >
                <GraduationCap className="h-4 w-4" />
                Education
              </Button>
              <Button
                size="sm"
                variant="ghost"
                className="flex items-center gap-2 text-muted-foreground hover:text-foreground hover:bg-muted transition-all duration-300"
                onClick={() => document.getElementById("services")?.scrollIntoView({ behavior: "smooth" })}
              >
                <Briefcase className="h-4 w-4" />
                Services
              </Button>
              <Button
                size="sm"
                variant="ghost"
                className="flex items-center gap-2 text-muted-foreground hover:text-foreground hover:bg-muted transition-all duration-300"
                onClick={() => document.getElementById("recommendations")?.scrollIntoView({ behavior: "smooth" })}
              >
                <Star className="h-4 w-4" />
                Recommendations
              </Button>
            </div>

            {/* Social Links */}
            <div
              className={`flex justify-center space-x-6 transition-all duration-1000 delay-700 ${isVisible ? "opacity-100" : "opacity-0"}`}
            >
              <a
                href="https://github.com/Afnan-Sayed"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-card hover:bg-secondary hover:text-secondary-foreground transition-all duration-300 transform hover:scale-110 hover:shadow-lg"
              >
                <Github className="h-6 w-6" />
              </a>
              <a
                href="https://www.linkedin.com/in/afnan-sayed-5354a0262/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-card hover:bg-secondary hover:text-secondary-foreground transition-all duration-300 transform hover:scale-110 hover:shadow-lg"
              >
                <Linkedin className="h-6 w-6" />
              </a>
              <a
                href="mailto:afnansayed50@gmail.com"
                className="p-3 rounded-full bg-card hover:bg-secondary hover:text-secondary-foreground transition-all duration-300 transform hover:scale-110 hover:shadow-lg"
              >
                <Mail className="h-6 w-6" />
              </a>
            </div>
          </div>

          {/* Scroll Indicator */}
          <div
            className={`flex justify-center mt-16 transition-all duration-1000 delay-1000 ${isVisible ? "opacity-100" : "opacity-0"}`}
          >
            <div className="animate-bounce">
              <div className="w-6 h-10 border-2 border-secondary rounded-full flex justify-center">
                <div className="w-1 h-3 bg-secondary rounded-full mt-2 animate-pulse"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
