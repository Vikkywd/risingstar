import { BookOpen, Heart, Users, Trophy } from "lucide-react"

export function About() {
  const features = [
    {
      icon: BookOpen,
      title: "Quality Education",
      description: "Comprehensive curriculum designed to foster intellectual growth and curiosity.",
    },
    {
      icon: Heart,
      title: "Nurturing Environment",
      description: "A caring atmosphere where every child feels valued and supported.",
    },
    {
      icon: Users,
      title: "Experienced Teachers",
      description: "Dedicated educators committed to bringing out the best in each student.",
    },
    {
      icon: Trophy,
      title: "Holistic Development",
      description: "Focus on academic, social, emotional, and physical growth.",
    },
  ]

  return (
    <section id="about" className="py-20 md:py-28 bg-card">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">About Us</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-3 text-balance">
            Learn Together With Us
          </h2>
          <p className="max-w-2xl mx-auto text-muted-foreground mt-4 text-lg">
            At Rising Star, we are dedicated to providing a nurturing and dynamic learning environment for children in
            Luanda, Angola.
          </p>
        </div>

        {/* Content grid */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image side */}
          <div className="relative">
            <div className="rounded-3xl overflow-hidden shadow-xl">
              <img
                src="/diverse-children-in-modern-classroom-learning-toge.jpg"
                alt="Students learning together"
                className="w-full h-[500px] object-cover"
              />
            </div>
            {/* Accent decoration */}
            <div className="absolute -z-10 -bottom-6 -right-6 w-full h-full rounded-3xl bg-primary/20" />
          </div>

          {/* Features side */}
          <div className="space-y-6">
            <p className="text-muted-foreground text-lg leading-relaxed">
              Our school offers comprehensive education through our Pre-Primary and Primary sections, focusing on
              holistic development and academic excellence. We believe every child has the potential to shine bright and
              succeed in all aspects of life.
            </p>

            <div className="grid sm:grid-cols-2 gap-6 pt-4">
              {features.map((feature) => (
                <div key={feature.title} className="p-6 rounded-2xl bg-secondary hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-bold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
