"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Phone, Mail, MapPin, Send, Facebook, Instagram } from "lucide-react"

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log(formData)
  }

  const contactInfo = [
    {
      icon: Phone,
      title: "Phone",
      value: "938 823 388",
      href: "tel:938823388",
    },
    {
      icon: Mail,
      title: "Email",
      value: "info@rsca-edu.com",
      href: "mailto:info@rsca-edu.com",
    },
    {
      icon: MapPin,
      title: "Location",
      value: "Rua João de Deus n 129/131, Vila Alice, Luanda",
      href: "#",
    },
  ]

  return (
    <section id="contact" className="py-20 md:py-28 bg-card">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Contact Us</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-3 text-balance">
            Get Enrolled Now
          </h2>
          <p className="max-w-2xl mx-auto text-muted-foreground mt-4 text-lg">
            {
              "We are always here to assist you! Whether you have questions about admissions, our curriculum, or any of our programs, feel free to reach out."
            }
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact info */}
          <div className="space-y-8">
            <div className="space-y-6">
              {contactInfo.map((info) => (
                <a
                  key={info.title}
                  href={info.href}
                  className="flex items-start gap-4 p-4 rounded-2xl bg-secondary hover:shadow-md transition-shadow"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center flex-shrink-0">
                    <info.icon className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{info.title}</p>
                    <p className="text-muted-foreground">{info.value}</p>
                  </div>
                </a>
              ))}
            </div>

            {/* Map placeholder */}
            <div className="rounded-2xl overflow-hidden h-64 bg-secondary">
              <img
                src="/placeholder.svg?height=256&width=600"
                alt="School location map"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Social links */}
            <div className="flex gap-4">
              <a
                href="https://www.facebook.com/profile.php?id=61566089501982"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-xl bg-primary hover:bg-primary/90 flex items-center justify-center transition-colors"
              >
                <Facebook className="h-5 w-5 text-primary-foreground" />
              </a>
              <a
                href="#"
                className="w-12 h-12 rounded-xl bg-accent hover:bg-accent/90 flex items-center justify-center transition-colors"
              >
                <Instagram className="h-5 w-5 text-accent-foreground" />
              </a>
            </div>
          </div>

          {/* Contact form */}
          <div className="bg-secondary rounded-3xl p-8">
            <h3 className="text-2xl font-bold text-foreground mb-6">Send us a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                    Full Name
                  </label>
                  <Input
                    id="name"
                    placeholder="Your name"
                    className="rounded-xl bg-card border-border"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                    Email Address
                  </label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    className="rounded-xl bg-card border-border"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                  Phone Number
                </label>
                <Input
                  id="phone"
                  placeholder="Your phone number"
                  className="rounded-xl bg-card border-border"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                  Message
                </label>
                <Textarea
                  id="message"
                  placeholder="How can we help you?"
                  rows={5}
                  className="rounded-xl bg-card border-border resize-none"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />
              </div>
              <Button
                type="submit"
                size="lg"
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-full"
              >
                Send Message
                <Send className="ml-2 h-4 w-4" />
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
