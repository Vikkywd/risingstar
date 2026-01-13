import { Bus, Waves, Music, Palette, Sparkles, Footprints } from "lucide-react"

export function Facilities() {
  const facilities = [
    {
      icon: Bus,
      title: "Bus Transport",
      description: "Safe, convenient school transportation ensuring timely arrivals and departures daily.",
    },
    {
      icon: Waves,
      title: "Swimming",
      description: "Guided swimming lessons promoting fitness, confidence, and water safety skills.",
    },
    {
      icon: Footprints,
      title: "Skating",
      description: "Fun skating sessions enhancing balance, coordination, and physical fitness.",
    },
    {
      icon: Music,
      title: "Music",
      description: "Interactive music classes encouraging rhythm, creativity, and musical expression.",
    },
    {
      icon: Sparkles,
      title: "Yoga",
      description: "Calming yoga sessions improving flexibility, focus, and overall well-being.",
    },
    {
      icon: Palette,
      title: "Drawing",
      description: "Creative drawing activities fostering imagination and fine motor skills.",
    },
  ]

  return (
    <section id="facilities" className="py-20 md:py-28 bg-card">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">School Facilities</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-3 text-balance">
            One School Serving All
          </h2>
          <p className="max-w-2xl mx-auto text-muted-foreground mt-4 text-lg">
            Our state-of-the-art facilities ensure a well-rounded educational experience for every child.
          </p>
        </div>

        {/* Facilities grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {facilities.map((facility, index) => (
            <div
              key={facility.title}
              className="group p-8 rounded-2xl bg-secondary hover:bg-primary transition-colors duration-300 cursor-pointer"
            >
              <div className="w-14 h-14 rounded-2xl bg-primary/10 group-hover:bg-card/20 flex items-center justify-center mb-6 transition-colors">
                <facility.icon className="h-7 w-7 text-primary group-hover:text-primary-foreground transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-foreground group-hover:text-primary-foreground mb-3 transition-colors">
                {facility.title}
              </h3>
              <p className="text-muted-foreground group-hover:text-primary-foreground/80 transition-colors">
                {facility.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
