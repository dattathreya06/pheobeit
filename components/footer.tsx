import Link from "next/link"
import Image from "next/image"
import { Mail, Phone, MapPin, Linkedin, Twitter } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-card border-t border-border mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
      <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-50 h-35 relative">
                <Image
                  src="/images/Phoebe IT -Logo-nobg.png"
                  alt="Phoebe IT logo"
                  fill
                  className="object-contain"
                />
              </div>
            </Link>
            <p className="text-muted-foreground text-sm">
              Enterprise IT solutions for businesses across the UAE.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/services/infrastructure" className="text-muted-foreground hover:text-accent transition">
                  Infrastructure
                </Link>
              </li>
              <li>
                <Link href="/services/cybersecurity" className="text-muted-foreground hover:text-accent transition">
                  Cybersecurity
                </Link>
              </li>
              <li>
                <Link href="/services/storage" className="text-muted-foreground hover:text-accent transition">
                  Storage & Data
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="text-muted-foreground hover:text-accent transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-muted-foreground hover:text-accent transition">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2 text-muted-foreground">
                <MapPin size={16} /> Ajman, UAE
              </li>
              <li className="flex items-center gap-2 text-muted-foreground">
                <Phone size={16} /> +971 6 XXX XXXX
              </li>
              <li className="flex items-center gap-2 text-muted-foreground">
                <Mail size={16} /> info@phoebeIT.ae
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-muted-foreground text-sm">© 2025 Phoebe IT. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#" className="text-muted-foreground hover:text-accent transition">
              <Linkedin size={20} />
            </a>
            <a href="#" className="text-muted-foreground hover:text-accent transition">
              <Twitter size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
