import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { MapPin, Building2, ArrowRight } from "lucide-react"

export function AboutPreview() {
  return (
    <section className="py-24 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">About Me</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Passionate about building impactful solutions with modern technologies
          </p>
        </div>

        <div className="mx-auto max-w-4xl">
          <Card className="overflow-hidden">
            <CardContent className="p-8 md:p-12">
              <div className="grid gap-8 md:grid-cols-2 md:gap-12 items-center">
                <div className="flex justify-center md:justify-start">
                  <Avatar className="h-48 w-48 border-4 border-primary/20">
                    <AvatarImage src="/professional-headshot-of-felix-orina.png" alt="Felix Orina" />
                    <AvatarFallback className="text-4xl font-bold bg-primary/10 text-primary">FO</AvatarFallback>
                  </Avatar>
                </div>

                <div className="text-center md:text-left">
                  <div className="flex items-center justify-center md:justify-start gap-2 text-sm text-muted-foreground mb-4">
                    <MapPin className="h-4 w-4" />
                    <span>Nairobi, Kenya</span>
                    <span>•</span>
                    <Building2 className="h-4 w-4" />
                    <span>Technopick Reliable Solutions Ltd</span>
                  </div>

                  <p className="text-lg leading-relaxed text-muted-foreground mb-6 text-pretty">
                    I'm Felix Orina, a Nairobi-based Full-Stack Software Engineer with 4+ years of experience building
                    scalable applications. Currently at Technopick Reliable Solutions Ltd, I specialize in modern
                    JavaScript frameworks and Django to deliver impactful solutions.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                    <Button asChild>
                      <Link href="/about">
                        Learn More About Me
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>

                    <Button variant="outline" asChild>
                      <Link href="https://linkedin.com/in/felixorina" target="_blank" rel="noopener noreferrer">
                        Connect on LinkedIn
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
