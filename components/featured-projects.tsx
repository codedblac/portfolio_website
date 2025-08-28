import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Github, ArrowRight } from "lucide-react"

const featuredProjects = [
  {
    title: "School ERP System",
    description:
      "Comprehensive school management system with student enrollment, grade tracking, and administrative tools.",
    image: "/school-management-dashboard-interface.png",
    technologies: ["Django", "React", "PostgreSQL", "REST API"],
    liveUrl: "https://school-erp-demo.vercel.app",
    githubUrl: "https://github.com/felixorina/school-erp",
  },
  {
    title: "E-commerce Platform",
    description: "Modern e-commerce application with payment integration, inventory management, and responsive design.",
    image: "/modern-ecommerce-interface.png",
    technologies: ["Next.js", "Stripe", "Tailwind CSS", "Vercel"],
    liveUrl: "https://ecommerce-felix.vercel.app",
    githubUrl: "https://github.com/felixorina/ecommerce-platform",
  },
  {
    title: "Portfolio Website",
    description: "Responsive portfolio website showcasing projects and skills with dark/light mode support.",
    image: "/modern-portfolio-website.png",
    technologies: ["Next.js", "Tailwind CSS", "Framer Motion", "TypeScript"],
    liveUrl: "https://felixorina.dev",
    githubUrl: "https://github.com/felixorina/portfolio",
  },
]

export function FeaturedProjects() {
  return (
    <section className="py-24 bg-muted/30">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Featured Projects</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            A selection of my recent work showcasing different technologies and approaches
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project, index) => (
            <Card
              key={index}
              className="group overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              <CardHeader>
                <CardTitle className="text-xl">{project.title}</CardTitle>
                <CardDescription className="text-pretty">{project.description}</CardDescription>
              </CardHeader>

              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <Badge key={tech} variant="secondary" className="text-xs">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>

              <CardFooter className="flex gap-2">
                <Button size="sm" asChild className="flex-1">
                  <Link href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="mr-2 h-4 w-4" />
                    Live Demo
                  </Link>
                </Button>

                <Button variant="outline" size="sm" asChild className="flex-1 bg-transparent">
                  <Link href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                    <Github className="mr-2 h-4 w-4" />
                    Code
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button size="lg" asChild>
            <Link href="/projects">
              View All Projects
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
