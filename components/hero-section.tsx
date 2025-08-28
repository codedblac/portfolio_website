import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowDown, Download, Eye } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/hero-background.png')",
        }}
      />
      {/* Dark overlay for better text contrast */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-8">
            <div className="inline-flex items-center rounded-full border px-3 py-1 text-sm font-medium bg-muted/50 text-muted-foreground mb-6">
              <span className="relative flex h-2 w-2 mr-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Available for new opportunities
            </div>

            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl text-balance">
              Hi, I'm <span className="text-primary">Felix Orina</span>
            </h1>

            <p className="mt-6 text-lg leading-8 text-muted-foreground sm:text-xl text-pretty">
              Full-Stack Software Engineer specializing in <span className="text-foreground font-semibold">React</span>,{" "}
              <span className="text-foreground font-semibold">Next.js</span>, and{" "}
              <span className="text-foreground font-semibold">Django</span>
            </p>

            <p className="mt-4 text-base text-muted-foreground">
              Based in Nairobi, Kenya • 4+ years of experience building scalable applications
            </p>
          </div>

          <div className="mt-10 flex items-center justify-center gap-x-6 flex-wrap gap-y-4">
            <Button size="lg" asChild className="group">
              <Link href="/projects">
                <Eye className="mr-2 h-4 w-4 transition-transform group-hover:scale-110" />
                View My Work
              </Link>
            </Button>

            <Button variant="outline" size="lg" asChild className="group bg-transparent">
              <Link href="/resume">
                <Download className="mr-2 h-4 w-4 transition-transform group-hover:scale-110" />
                Download Resume
              </Link>
            </Button>
          </div>

          <div className="mt-16 animate-bounce">
            <ArrowDown className="mx-auto h-6 w-6 text-muted-foreground" />
          </div>
        </div>
      </div>
    </section>
  )
}
