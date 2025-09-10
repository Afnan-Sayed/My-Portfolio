"use client"

import type React from "react"

import { useEffect, useState, useRef } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Mail, Phone, MapPin, Linkedin, Github, Send, CheckCircle, Calendar } from "lucide-react"

export function ContactSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [typewriterText, setTypewriterText] = useState("")
  const [formData, setFormData] = useState({ name: "", email: "", message: "" })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [showConfetti, setShowConfetti] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  const fullText = "Let's create something amazing together!"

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
      }, 100)

      return () => clearInterval(timer)
    }
  }, [isVisible])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 2000))

    setIsSubmitting(false)
    setIsSubmitted(true)
    setShowConfetti(true)

    // Hide confetti after animation
    setTimeout(() => setShowConfetti(false), 3000)

    // Reset form after success message
    setTimeout(() => {
      setIsSubmitted(false)
      setFormData({ name: "", email: "", message: "" })
    }, 5000)
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const contactInfo = [
    {
      icon: <Mail className="h-6 w-6" />,
      label: "Email",
      value: "afnan.sayed@example.com",
      href: "mailto:afnan.sayed@example.com",
    },
    {
      icon: <Phone className="h-6 w-6" />,
      label: "Phone",
      value: "+20 123 456 7890",
      href: "tel:+201234567890",
    },
    {
      icon: <MapPin className="h-6 w-6" />,
      label: "Location",
      value: "Cairo, Egypt",
      href: "#",
    },
    {
      icon: <Calendar className="h-6 w-6" />,
      label: "Availability",
      value: "Open to opportunities",
      href: "#",
    },
  ]

  const socialLinks = [
    {
      icon: <Linkedin className="h-6 w-6" />,
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/afnan-sayed-5354a0262/",
      color: "hover:text-blue-600",
    },
    {
      icon: <Github className="h-6 w-6" />,
      label: "GitHub",
      href: "https://github.com/Afnan-Sayed",
      color: "hover:text-gray-800",
    },
    {
      icon: <Mail className="h-6 w-6" />,
      label: "Email",
      href: "mailto:afnan.sayed@example.com",
      color: "hover:text-red-600",
    },
  ]

  return (
    <section ref={sectionRef} id="contact" className="py-20 bg-background relative overflow-hidden">
      {/* Confetti Animation */}
      {showConfetti && (
        <div className="absolute inset-0 pointer-events-none z-10">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-bounce"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${2 + Math.random() * 2}s`,
              }}
            >
              <div
                className={`w-2 h-2 rounded-full ${
                  ["bg-secondary", "bg-accent", "bg-primary"][Math.floor(Math.random() * 3)]
                }`}
              />
            </div>
          ))}
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2
            className={`text-4xl md:text-5xl font-bold text-primary mb-6 font-[family-name:var(--font-space-grotesk)] transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            Get In Touch
          </h2>
          <div
            className={`text-xl md:text-2xl text-accent font-semibold min-h-[2rem] mb-4 transition-all duration-1000 delay-300 ${
              isVisible ? "opacity-100" : "opacity-0"
            }`}
          >
            {typewriterText}
            <span className="animate-pulse">|</span>
          </div>
          <p
            className={`text-lg text-muted-foreground max-w-3xl mx-auto font-[family-name:var(--font-dm-sans)] transition-all duration-1000 delay-500 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            I'm always excited to discuss new opportunities, collaborate on interesting projects, or simply connect with
            fellow developers. Feel free to reach out!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div
            className={`transition-all duration-1000 delay-700 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
            }`}
          >
            <Card className="bg-card/50 backdrop-blur-sm border-secondary/20">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-primary mb-6 font-[family-name:var(--font-space-grotesk)]">
                  Send Me a Message
                </h3>

                {isSubmitted ? (
                  <div className="text-center py-12 space-y-4">
                    <CheckCircle className="h-16 w-16 text-green-500 mx-auto animate-bounce" />
                    <h4 className="text-xl font-semibold text-green-600">Message Sent Successfully!</h4>
                    <p className="text-muted-foreground">
                      Thank you for reaching out. I'll get back to you within 24 hours.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-foreground font-medium">
                        Full Name
                      </Label>
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        placeholder="Your full name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="bg-background border-border focus:border-secondary focus:ring-secondary"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-foreground font-medium">
                        Email Address
                      </Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="your.email@example.com"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="bg-background border-border focus:border-secondary focus:ring-secondary"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message" className="text-foreground font-medium">
                        Message
                      </Label>
                      <Textarea
                        id="message"
                        name="message"
                        placeholder="Tell me about your project or just say hello..."
                        rows={5}
                        value={formData.message}
                        onChange={handleInputChange}
                        required
                        className="bg-background border-border focus:border-secondary focus:ring-secondary resize-none"
                      />
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      disabled={isSubmitting}
                      className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90 transition-all duration-300 transform hover:scale-105"
                    >
                      {isSubmitting ? (
                        <div className="flex items-center space-x-2">
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white" />
                          <span>Sending...</span>
                        </div>
                      ) : (
                        <div className="flex items-center space-x-2">
                          <Send className="h-4 w-4" />
                          <span>Send Message</span>
                        </div>
                      )}
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Contact Information */}
          <div
            className={`space-y-8 transition-all duration-1000 delay-900 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
            }`}
          >
            {/* Contact Details */}
            <Card className="bg-gradient-to-br from-secondary/5 to-accent/5 border-secondary/20">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-primary mb-6 font-[family-name:var(--font-space-grotesk)]">
                  Contact Information
                </h3>
                <div className="space-y-6">
                  {contactInfo.map((info, index) => (
                    <div key={index} className="flex items-center space-x-4">
                      <div className="p-3 bg-secondary/10 rounded-lg text-secondary">{info.icon}</div>
                      <div>
                        <p className="font-medium text-foreground">{info.label}</p>
                        {info.href !== "#" ? (
                          <a href={info.href} className="text-muted-foreground hover:text-secondary transition-colors">
                            {info.value}
                          </a>
                        ) : (
                          <p className="text-muted-foreground">{info.value}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Social Links */}
            <Card className="bg-card/50 backdrop-blur-sm border-secondary/20">
              <CardContent className="p-8">
                <h3 className="text-xl font-bold text-primary mb-6 font-[family-name:var(--font-space-grotesk)]">
                  Connect With Me
                </h3>
                <div className="flex space-x-4">
                  {socialLinks.map((social, index) => (
                    <a
                      key={index}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`p-4 bg-background rounded-lg border border-border hover:border-secondary transition-all duration-300 transform hover:scale-110 hover:shadow-lg ${social.color}`}
                      aria-label={social.label}
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
                <p className="text-sm text-muted-foreground mt-4">
                  Follow me on social media for updates on my latest projects and tech insights.
                </p>
              </CardContent>
            </Card>

            {/* Call to Action */}
            <Card className="bg-gradient-to-r from-primary/5 to-secondary/5 border-secondary/20">
              <CardContent className="p-8 text-center">
                <h3 className="text-xl font-bold text-primary mb-4 font-[family-name:var(--font-space-grotesk)]">
                  Ready to Work Together?
                </h3>
                <p className="text-muted-foreground mb-6">
                  Whether you have a project in mind or just want to chat about technology, I'd love to hear from you.
                </p>
                <Button
                  size="lg"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 transform hover:scale-105"
                  onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                >
                  Start a Conversation
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
