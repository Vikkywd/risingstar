import { Button } from "@/components/ui/button"
import { ArrowRight, Star } from "lucide-react"

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-secondary">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-20 h-20 rounded-full bg-primary/10 animate-pulse" />
        <div className="absolute top-40 right-20 w-32 h-32 rounded-full bg-accent/10 animate-pulse delay-300" />
        <div className="absolute bottom-20 left-1/4 w-16 h-16 rounded-full bg-primary/5 animate-pulse delay-500" />
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="relative z-10 space-y-6">
            <div className="inline-flex items-center gap-2 bg-card rounded-full px-4 py-2 shadow-sm">
              <Star className="h-4 w-4 text-accent fill-accent" />
              <span className="text-sm font-medium text-foreground">{"Quality Education Since 2024"}</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
              Rising Star <span className="text-primary">{"Children's"}</span> Academy
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed">
              {
                "To provide quality education that fosters all-rounded knowledge and empowers students to make a positive impact on the ever-changing world."
              }
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8 group"
              >
                Learn More
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="rounded-full px-8 border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
              >
                Contact Us
              </Button>
            </div>

            {/* Stats */}
            <div className="flex gap-8 pt-8">
              <div>
                <p className="text-3xl font-bold text-primary">500+</p>
                <p className="text-sm text-muted-foreground">Students</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-primary">30+</p>
                <p className="text-sm text-muted-foreground">Classes</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-primary">50+</p>
                <p className="text-sm text-muted-foreground">Teachers</p>
              </div>
            </div>
          </div>

          {/* Right image grid */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="rounded-2xl overflow-hidden shadow-lg aspect-[4/5]">
                  <img
                    src="/happy-children-learning-in-classroom.jpg"
                    alt="Children learning in classroom"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden shadow-lg aspect-square">
                  <img src="/children-playing-in-school-playground.jpg" alt="Children playing" className="w-full h-full object-cover" />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="rounded-2xl overflow-hidden shadow-lg aspect-square">
                  <img
                    src="/children-doing-arts-and-crafts.jpg"
                    alt="Children doing arts and crafts"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden shadow-lg aspect-[4/5]">
                  <img
                    src="/teacher-helping-young-students.jpg"
                    alt="Teacher helping students"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-4 -left-4 bg-accent text-accent-foreground rounded-2xl p-4 shadow-lg">
              <p className="text-2xl font-bold">10+</p>
              <p className="text-sm">Years Experience</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
