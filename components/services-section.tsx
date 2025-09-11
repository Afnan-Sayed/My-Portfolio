import { Code, Database, Cloud, Smartphone, Globe, Shield } from "lucide-react"

export function ServicesSection() {
  const services = [
    {
      icon: <Database className="h-8 w-8" />,
      title: "Full Backend Systems",
      description: "Complete backend development including APIs, databases, and server architecture design.",
    },
    {
      icon: <Cloud className="h-8 w-8" />,
      title: "AWS Cloud Solutions",
      description:
        "Cloud infrastructure setup, deployment, and management using AWS services.",
    },
    {
      icon: <Globe className="h-8 w-8" />,
      title: "Web Applications",
      description: "Modern, scalable web applications with real-time features.",
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Secure Systems",
      description: "Implementation of secure authentication, authorization, and data protection measures.",
    },
  ]

  return (
    <section id="services" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12 text-foreground">Offered Services</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div key={index} className="bg-card rounded-lg p-6 shadow-lg border hover:shadow-xl transition-shadow">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary mr-4">
                  {service.icon}
                </div>
                <h3 className="text-xl font-semibold text-foreground">{service.title}</h3>
              </div>
              <p className="text-muted-foreground">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
