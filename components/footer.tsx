import { Phone, Mail, MapPin, Facebook, Instagram } from "lucide-react"

export function Footer() {
  const quickLinks = [
    { href: "#home", label: "Home" },
    { href: "#about", label: "About Us" },
    { href: "#programs", label: "Programs" },
    { href: "#facilities", label: "Facilities" },
    { href: "#gallery", label: "Gallery" },
    { href: "#contact", label: "Contact Us" },
  ]

  return (
    <footer className="bg-foreground text-card">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand column */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-xl">RS</span>
              </div>
              <div>
                <h3 className="font-bold text-lg">Rising Star</h3>
                <p className="text-sm text-card/70">{"Children's Academy"}</p>
              </div>
            </div>
            <p className="text-card/70 text-sm leading-relaxed">
              Dedicated to providing quality education that fosters all-rounded knowledge and empowers students to make
              a positive impact.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-bold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-card/70 hover:text-card transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h4 className="font-bold text-lg mb-4">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-primary mt-0.5" />
                <span className="text-card/70">938 823 388</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-primary mt-0.5" />
                <span className="text-card/70">info@rsca-edu.com</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary mt-0.5" />
                <span className="text-card/70">Rua João de Deus n 129/131, Vila Alice, Luanda, Angola</span>
              </li>
            </ul>
          </div>

          {/* Social & newsletter */}
          <div>
            <h4 className="font-bold text-lg mb-4">Follow Us</h4>
            <div className="flex gap-4 mb-6">
              <a
                href="https://www.facebook.com/profile.php?id=61566089501982"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-card/10 hover:bg-primary flex items-center justify-center transition-colors"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-card/10 hover:bg-primary flex items-center justify-center transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
            <p className="text-card/70 text-sm">
              Stay connected with us for the latest updates on school events and activities.
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-card/10 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-card/50 text-sm">
            © {new Date().getFullYear()} Rising Star {"Children's"} Academy. All rights reserved.
          </p>
          <p className="text-card/50 text-sm">Powered by Rising Star</p>
        </div>
      </div>
    </footer>
  )
}
