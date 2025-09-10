"use client"

import { useEffect, useState, useRef } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github, Calendar, Users, TrendingUp, Filter } from "lucide-react"

interface Project {
  id: string
  title: string
  description: string
  longDescription: string
  image: string
  technologies: string[]
  category: string
  githubUrl?: string
  liveUrl?: string
  date: string
  impact?: string
  teamSize?: number
  status: "completed" | "in-progress" | "planned"
}

export function ProjectsSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [activeFilter, setActiveFilter] = useState("All")
  const [hoveredProject, setHoveredProject] = useState<string | null>(null)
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

  const projects: Project[] = [
    {
      id: "1",
      title: "Car Care Services",
      description: "Backend platform for on-demand mobile car care services with Spring Boot",
      longDescription:
        "A backend system for managing on-demand car care solutions such as car wash, tire replacement, towing, and battery services. It supports three roles: customers (manage cars, request and track services), providers (accept requests, update status, manage services), and admins (manage users, providers, services, bookings, and settings). The platform leverages a modular Spring Boot architecture with JWT-based security and MySQL persistence.",
      image: "/Car Care Service.jpg",
      technologies: [
        "Java 21",
        "Spring Boot",
        "Spring Security (JWT)",
        "JPA",
        "MySQL",
        "Maven",
        "REST APIs",
        "Lombok"
      ],
      category: "Backend",
      githubUrl: "https://github.com/Afnan-Sayed/Car-Care-Services",
      date: "2025, August",
      impact: "Enabled a scalable and secure platform for connecting customers with verified car service providers",
      teamSize: 5,
      status: "completed",
}
,

{
  id: "2",
  title: "Mini Social Media Platform",
  description: "Lightweight social networking platform with posts, groups, and real-time notifications",
  longDescription:
    "MiniSocial is a lightweight social networking application built with Java EE and deployed on JBoss EAP. It enables users to manage profiles, connect with friends, create and engage with posts, join groups, and receive real-time notifications via JMS. The system ensures role-based security with JWT and a clean modular architecture for scalability and maintainability.",
  image: "/minisocial-dashboard.png",
  technologies: [
    "Java EE",
    "JBoss EAP 8",
    "EJB",
    "JPA",
    "JTA",
    "JAX-RS",
    "JWT",
    "JMS",
    "MySQL",
    "Maven"
  ],
  category: "Backend",
  githubUrl: "https://github.com/Afnan-Sayed/Mini-Social",
  date: "2025, May",
  impact: "Facilitated seamless social interactions with secure authentication and real-time notifications",
  teamSize: 4,
  status: "completed",
},
    {
      id: "3",
      title: "Cloud Infrastructure Automation",
      description: "AWS infrastructure as code with automated deployment pipelines",
      longDescription:
        "Automated cloud infrastructure deployment using Terraform and AWS services. Includes CI/CD pipelines, monitoring, and auto-scaling configurations.",
      image: "/aws-cloud-infrastructure-automation.jpg",
      technologies: ["AWS", "Terraform", "Docker", "Jenkins", "Python"],
      category: "DevOps",
      githubUrl: "https://github.com/Afnan-Sayed/aws-infrastructure",
      date: "2024",
      impact: "Reduced deployment time by 70%",
      teamSize: 3,
      status: "completed",
    },
    {
      id: "4",
      title: "Real-time Chat Application",
      description: "WebSocket-based chat app with real-time messaging and file sharing",
      longDescription:
        "Modern chat application with real-time messaging, file sharing, group chats, and user presence indicators. Built with Node.js and Socket.io.",
      image: "/realtime-chat-application-modern.jpg",
      technologies: ["Node.js", "Socket.io", "React", "MongoDB", "Redis"],
      category: "Web App",
      githubUrl: "https://github.com/Afnan-Sayed/chat-app",
      liveUrl: "https://chat-demo.example.com",
      date: "2023",
      impact: "Supports 1000+ concurrent users",
      teamSize: 2,
      status: "completed",
    },
    {
      id: "5",
      title: "AI-Powered Code Assistant",
      description: "Machine learning tool for code optimization and bug detection",
      longDescription:
        "AI-powered development tool that analyzes code quality, suggests optimizations, and detects potential bugs. Integrates with popular IDEs and version control systems.",
      image: "/ai-code-assistant-development-tool.jpg",
      technologies: ["Python", "TensorFlow", "FastAPI", "React", "Docker"],
      category: "AI/ML",
      githubUrl: "https://github.com/Afnan-Sayed/ai-code-assistant",
      date: "2024",
      impact: "Improved code quality by 40%",
      teamSize: 1,
      status: "in-progress",
    },
    {
      id: "6",
      title: "Mobile Task Manager",
      description: "Cross-platform mobile app for project and task management",
      longDescription:
        "Feature-rich mobile application for task and project management with offline support, team collaboration, and progress tracking. Built with React Native.",
      image: "/mobile-task-manager-app-interface.jpg",
      technologies: ["React Native", "Node.js", "MongoDB", "Firebase"],
      category: "Mobile",
      githubUrl: "https://github.com/Afnan-Sayed/task-manager-mobile",
      date: "2024",
      impact: "Boosted team productivity by 50%",
      teamSize: 3,
      status: "completed",
    },
  ]

  const categories = ["All", "Full-Stack", "Enterprise", "DevOps", "Web App", "AI/ML", "Mobile"]

  const filteredProjects = activeFilter === "All" ? projects : projects.filter((p) => p.category === activeFilter)

  const getStatusColor = (status: Project["status"]) => {
    switch (status) {
      case "completed":
        return "bg-green-500/10 text-green-600 border-green-500/20"
      case "in-progress":
        return "bg-yellow-500/10 text-yellow-600 border-yellow-500/20"
      case "planned":
        return "bg-blue-500/10 text-blue-600 border-blue-500/20"
      default:
        return "bg-gray-500/10 text-gray-600 border-gray-500/20"
    }
  }

  return (
    <section ref={sectionRef} id="projects" className="py-20 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2
            className={`text-4xl md:text-5xl font-bold text-primary mb-6 font-[family-name:var(--font-space-grotesk)] transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            Featured Projects
          </h2>
          <p
            className={`text-xl text-muted-foreground max-w-3xl mx-auto font-[family-name:var(--font-dm-sans)] transition-all duration-1000 delay-300 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            A showcase of my recent work, from enterprise applications to innovative AI solutions. Each project
            represents a unique challenge and learning opportunity.
          </p>
        </div>

        {/* GitHub Integration Link */}
        <div
          className={`text-center mb-12 transition-all duration-1000 delay-500 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <Button
            variant="outline"
            asChild
            className="hover:bg-secondary hover:text-secondary-foreground bg-transparent"
          >
            <a
              href="https://github.com/Afnan-Sayed"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2"
            >
              <Github className="h-5 w-5" />
              <span>View All Projects on GitHub</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          </Button>
        </div>

        {/* Category Filters */}
        <div
          className={`flex flex-wrap justify-center gap-3 mb-12 transition-all duration-1000 delay-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="flex items-center space-x-2 text-muted-foreground mb-2">
            <Filter className="h-4 w-4" />
            <span className="text-sm font-medium">Filter by category:</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Button
                key={category}
                variant={activeFilter === category ? "default" : "outline"}
                size="sm"
                onClick={() => setActiveFilter(category)}
                className={`transition-all duration-300 ${
                  activeFilter === category
                    ? "bg-secondary text-secondary-foreground shadow-lg"
                    : "hover:bg-secondary/10 hover:border-secondary"
                }`}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div
          className={`grid md:grid-cols-2 lg:grid-cols-3 gap-8 transition-all duration-1000 delay-900 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {filteredProjects.map((project, index) => (
            <Card
              key={project.id}
              className={`group cursor-pointer hover:shadow-2xl hover:shadow-secondary/20 transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 ${
                hoveredProject === project.id ? "ring-2 ring-secondary" : ""
              }`}
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardContent className="p-0 overflow-hidden">
                {/* Project Image */}
                <div className="relative overflow-hidden">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute top-4 right-4">
                    <Badge className={`${getStatusColor(project.status)} border`}>
                      {project.status.replace("-", " ")}
                    </Badge>
                  </div>
                  {/* Overlay Actions */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="flex space-x-3">
                      {project.githubUrl && (
                        <Button size="sm" variant="secondary" asChild>
                          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                            <Github className="h-4 w-4" />
                          </a>
                        </Button>
                      )}
                      {project.liveUrl && (
                        <Button size="sm" variant="secondary" asChild>
                          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="h-4 w-4" />
                          </a>
                        </Button>
                      )}
                    </div>
                  </div>
                </div>

                {/* Project Content */}
                <div className="p-6 space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-bold text-foreground group-hover:text-secondary transition-colors">
                        {project.title}
                      </h3>
                      <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                        <Calendar className="h-3 w-3" />
                        <span>{project.date}</span>
                      </div>
                    </div>
                    <p className="text-muted-foreground text-sm leading-relaxed">{project.description}</p>
                  </div>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <Badge key={tech} variant="secondary" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                    {project.technologies.length > 4 && (
                      <Badge variant="outline" className="text-xs">
                        +{project.technologies.length - 4} more
                      </Badge>
                    )}
                  </div>

                  {/* Project Stats */}
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    {project.impact && (
                      <div className="flex items-center space-x-1">
                        <TrendingUp className="h-3 w-3 text-green-500" />
                        <span>{project.impact}</span>
                      </div>
                    )}
                    {project.teamSize && (
                      <div className="flex items-center space-x-1">
                        <Users className="h-3 w-3" />
                        <span>
                          {project.teamSize} member{project.teamSize > 1 ? "s" : ""}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex space-x-2 pt-2">
                    {project.githubUrl && (
                      <Button variant="outline" size="sm" asChild className="flex-1 bg-transparent">
                        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                          <Github className="h-4 w-4 mr-2" />
                          Code
                        </a>
                      </Button>
                    )}
                    {project.liveUrl && (
                      <Button size="sm" asChild className="flex-1">
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="h-4 w-4 mr-2" />
                          Live Demo
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Projects Summary */}
        <div
          className={`mt-16 transition-all duration-1000 delay-1100 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <Card className="bg-gradient-to-r from-primary/5 to-secondary/5 border-secondary/20">
            <CardContent className="p-8 text-center">
              <h3 className="text-2xl font-bold text-primary mb-4 font-[family-name:var(--font-space-grotesk)]">
                Project Impact & Achievements
              </h3>
              <p className="text-lg text-foreground mb-8 max-w-3xl mx-auto font-[family-name:var(--font-dm-sans)]">
                Each project represents a commitment to excellence, innovation, and real-world impact. From enterprise
                solutions to cutting-edge AI applications, I focus on delivering value through technology.
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-secondary">25+</div>
                  <div className="text-sm text-muted-foreground">Projects Completed</div>
                </div>
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-accent">15+</div>
                  <div className="text-sm text-muted-foreground">Technologies Used</div>
                </div>
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-primary">50K+</div>
                  <div className="text-sm text-muted-foreground">Lines of Code</div>
                </div>
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-secondary">100%</div>
                  <div className="text-sm text-muted-foreground">Client Satisfaction</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
