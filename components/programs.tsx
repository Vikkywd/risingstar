import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function Programs() {
  const programs = [
    {
      title: "Pre-Primary",
      age: "Ages 2-5",
      description:
        "Our Pre-Primary section fosters early childhood development through play-based learning, nurturing curiosity, creativity, and social skills.",
      image: "/preschool-children-playing-and-learning.jpg",
      color: "bg-primary",
    },
    {
      title: "Primary",
      age: "Ages 6-12",
      description:
        "Our Primary section builds strong academic foundations, promoting critical thinking, problem-solving, and personal growth in a supportive environment.",
      image: "/primary-school-children-studying.jpg",
      color: "bg-accent",
    },
  ]

  return (
    <section id="programs" className="py-20 md:py-28 bg-secondary">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Our Programs</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-3 text-balance">
            Educational Programs
          </h2>
          <p className="max-w-2xl mx-auto text-muted-foreground mt-4 text-lg">
            Discover our comprehensive educational programs designed to meet the unique needs of every child.
          </p>
        </div>

        {/* Programs grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {programs.map((program, index) => (
            <div
              key={program.title}
              className="group bg-card rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={program.image || "/placeholder.svg"}
                  alt={program.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div
                  className={`absolute top-4 left-4 ${program.color} text-card rounded-full px-4 py-1 text-sm font-semibold`}
                >
                  {program.age}
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-foreground mb-3">{program.title}</h3>
                <p className="text-muted-foreground mb-6">{program.description}</p>
                <Button
                  variant="ghost"
                  className="group/btn text-primary hover:text-primary/80 p-0 h-auto font-semibold"
                >
                  Learn More
                  <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
