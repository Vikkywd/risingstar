import { Button } from "@/components/ui/button"
import { Users } from "lucide-react"

export function ExtraClasses() {
  const classes = [
    {
      title: "Crafting Session",
      description: "Hands-on activities using various materials to inspire creativity and imagination.",
      students: 30,
      image: "/children-doing-crafts-and-creative-activities.jpg",
    },
    {
      title: "Drawing Session",
      description: "Focused time for students to express themselves through artistic drawings.",
      students: 40,
      image: "/children-drawing-and-painting-in-art-class.jpg",
    },
    {
      title: "Creativity Session",
      description: "Innovative exercises encouraging out-of-the-box thinking and problem-solving skills.",
      students: 35,
      image: "/children-doing-creative-group-activities.jpg",
    },
  ]

  return (
    <section className="py-20 md:py-28 bg-primary">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-primary-foreground/80 font-semibold text-sm uppercase tracking-wider">Take a Look</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mt-3 text-balance">
            Creative Extra Classes
          </h2>
          <p className="max-w-2xl mx-auto text-primary-foreground/80 mt-4 text-lg">
            Explore our additional programs designed to nurture creativity and special talents.
          </p>
        </div>

        {/* Classes grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {classes.map((cls) => (
            <div
              key={cls.title}
              className="bg-card rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="relative h-48 overflow-hidden">
                <img src={cls.image || "/placeholder.svg"} alt={cls.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-2">{cls.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">{cls.description}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Users className="h-4 w-4" />
                    <span>{cls.students} Students</span>
                  </div>
                  <Button size="sm" className="bg-accent hover:bg-accent/90 text-accent-foreground rounded-full">
                    Join Class
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
