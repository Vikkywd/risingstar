"use client"

import { useState } from "react"
import { X } from "lucide-react"

export function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

  const images = [
    "/children-in-school-assembly.jpg",
    "/kids-doing-sports-activities.jpg",
    "/children-in-science-class-experiment.jpg",
    "/school-cultural-day-celebration.jpg",
    "/children-reading-in-library.jpg",
    "/students-on-field-trip.jpg",
    "/kids-graduation-ceremony.jpg",
    "/placeholder.svg?height=400&width=600",
  ]

  return (
    <section id="gallery" className="py-20 md:py-28 bg-secondary">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Take a Look</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-3 text-balance">
            Activity Gallery
          </h2>
          <p className="max-w-2xl mx-auto text-muted-foreground mt-4 text-lg">
            Explore memorable moments from our school activities and events.
          </p>
        </div>

        {/* Gallery grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {images.map((image, index) => (
            <button
              key={index}
              onClick={() => setSelectedImage(image)}
              className={`relative overflow-hidden rounded-2xl cursor-pointer group ${
                index === 0 || index === 5 ? "md:col-span-2 md:row-span-2" : ""
              }`}
            >
              <img
                src={image || "/placeholder.svg"}
                alt={`Gallery image ${index + 1}`}
                className={`w-full object-cover transition-transform duration-300 group-hover:scale-110 ${
                  index === 0 || index === 5 ? "h-64 md:h-full" : "h-40 md:h-48"
                }`}
              />
              <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/20 transition-colors duration-300" />
            </button>
          ))}
        </div>

        {/* Lightbox */}
        {selectedImage && (
          <div
            className="fixed inset-0 z-50 bg-foreground/90 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button
              className="absolute top-4 right-4 text-card hover:text-card/80 transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              <X className="h-8 w-8" />
            </button>
            <img
              src={selectedImage || "/placeholder.svg"}
              alt="Gallery preview"
              className="max-w-full max-h-[90vh] rounded-2xl"
            />
          </div>
        )}
      </div>
    </section>
  )
}
