import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ContactForm } from "@/components/contact-form"
import { Mail, Phone, MapPin, Clock } from "lucide-react"

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Get in <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Touch</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Have questions about our services? Our team is ready to help. Reach out to us and let's discuss how we can
            support your business.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Information */}
            <div className="lg:col-span-1">
              <h2 className="text-2xl font-bold mb-8">Contact Information</h2>

              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                      <MapPin className="text-white" size={24} />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">Location</h3>
                    <p className="text-muted-foreground">Ajman, United Arab Emirates</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                      <Phone className="text-white" size={24} />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">Phone</h3>
                    <p className="text-muted-foreground">+971 6 XXX XXXX</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                      <Mail className="text-white" size={24} />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">Email</h3>
                    <p className="text-muted-foreground">info@phoebeIT.ae</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                      <Clock className="text-white" size={24} />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">Business Hours</h3>
                    <p className="text-muted-foreground">Monday - Friday: 9:00 AM - 6:00 PM</p>
                    <p className="text-muted-foreground">Saturday - Sunday: Closed</p>
                  </div>
                </div>
              </div>

              {/* Quick Links */}
              <div className="mt-12 pt-8 border-t border-border">
                <h3 className="font-bold text-lg mb-4">Quick Links</h3>
                <ul className="space-y-2">
                  <li>
                    <a href="/services/infrastructure" className="text-accent hover:text-accent/80 transition">
                      Infrastructure Solutions
                    </a>
                  </li>
                  <li>
                    <a href="/services/cybersecurity" className="text-accent hover:text-accent/80 transition">
                      Cybersecurity Services
                    </a>
                  </li>
                  <li>
                    <a href="/services/storage" className="text-accent hover:text-accent/80 transition">
                      Storage & Data Management
                    </a>
                  </li>
                  <li>
                    <a href="/about" className="text-accent hover:text-accent/80 transition">
                      About Us
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-card border border-border rounded-lg p-8">
                <h2 className="text-2xl font-bold mb-6">Send us a Message</h2>
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card/50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-16 text-center">Frequently Asked Questions</h2>
          <div className="space-y-6">
            <div className="bg-background border border-border rounded-lg p-6">
              <h3 className="font-bold text-lg mb-2">What is your response time for support requests?</h3>
              <p className="text-muted-foreground">
                We aim to respond to all inquiries within 24 hours during business days. For urgent issues, our 24/7
                support team is available to assist you immediately.
              </p>
            </div>

            <div className="bg-background border border-border rounded-lg p-6">
              <h3 className="font-bold text-lg mb-2">Do you offer customized solutions?</h3>
              <p className="text-muted-foreground">
                Yes, we specialize in tailored IT solutions designed specifically for your business needs. We'll work
                with you to understand your requirements and create a solution that fits perfectly.
              </p>
            </div>

            <div className="bg-background border border-border rounded-lg p-6">
              <h3 className="font-bold text-lg mb-2">What industries do you serve?</h3>
              <p className="text-muted-foreground">
                We serve a wide range of industries including finance, healthcare, retail, manufacturing, and
                government. Our expertise spans multiple sectors across the UAE.
              </p>
            </div>

            <div className="bg-background border border-border rounded-lg p-6">
              <h3 className="font-bold text-lg mb-2">Do you provide training for our staff?</h3>
              <p className="text-muted-foreground">
                Absolutely. We offer comprehensive training programs to ensure your team can effectively use and
                maintain the solutions we implement.
              </p>
            </div>

            <div className="bg-background border border-border rounded-lg p-6">
              <h3 className="font-bold text-lg mb-2">What are your service level agreements?</h3>
              <p className="text-muted-foreground">
                We offer flexible SLAs tailored to your business requirements, with uptime guarantees and defined
                response times for different severity levels.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
