import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Award, Users, Target, Zap } from "lucide-react"

export default function About() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            About{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Phoebe IT</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Transforming businesses through innovative IT solutions, trusted expertise, and unwavering commitment to
            excellence across the UAE.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card/50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-8">Our Story</h2>
          <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
            <p>
              Founded with a vision to revolutionize IT services in the UAE, Phoebe IT emerged from a deep understanding
              of the challenges businesses face in today's digital landscape. Our founders recognized that companies
              needed more than just technology solutions—they needed trusted partners who understood their unique needs.
            </p>
            <p>
              Over the years, we've grown from a small team of passionate technologists to a comprehensive IT solutions
              provider serving enterprises across multiple sectors. Our journey has been defined by our commitment to
              delivering reliable, secure, and scalable solutions that drive real business value.
            </p>
            <p>
              Today, Phoebe IT stands as a beacon of excellence in the region, known for our technical expertise,
              customer-centric approach, and proven track record of successful implementations. We continue to evolve,
              staying ahead of technological trends while maintaining the core values that define us.
            </p>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold mb-16 text-center">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-card border border-border rounded-lg p-8 hover:border-accent transition">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center mb-4">
                <Award className="text-white" size={24} />
              </div>
              <h3 className="font-bold text-lg mb-3">Excellence</h3>
              <p className="text-muted-foreground">
                We pursue excellence in every project, delivering solutions that exceed expectations and set industry
                standards.
              </p>
            </div>

            <div className="bg-card border border-border rounded-lg p-8 hover:border-accent transition">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center mb-4">
                <Users className="text-white" size={24} />
              </div>
              <h3 className="font-bold text-lg mb-3">Partnership</h3>
              <p className="text-muted-foreground">
                We view our clients as partners, working collaboratively to understand their goals and deliver tailored
                solutions.
              </p>
            </div>

            <div className="bg-card border border-border rounded-lg p-8 hover:border-accent transition">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center mb-4">
                <Target className="text-white" size={24} />
              </div>
              <h3 className="font-bold text-lg mb-3">Integrity</h3>
              <p className="text-muted-foreground">
                Honesty and transparency guide our interactions. We provide honest advice and deliver on our
                commitments.
              </p>
            </div>

            <div className="bg-card border border-border rounded-lg p-8 hover:border-accent transition">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center mb-4">
                <Zap className="text-white" size={24} />
              </div>
              <h3 className="font-bold text-lg mb-3">Innovation</h3>
              <p className="text-muted-foreground">
                We embrace emerging technologies and continuously innovate to keep our clients ahead of the curve.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Highlights */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card/50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold mb-16 text-center">Why Our Team Matters</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-5xl font-bold text-accent mb-2">50+</div>
              <h3 className="font-bold text-lg mb-2">Expert Professionals</h3>
              <p className="text-muted-foreground">
                Seasoned IT professionals with decades of combined experience across infrastructure, security, and data
                management.
              </p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-accent mb-2">200+</div>
              <h3 className="font-bold text-lg mb-2">Successful Projects</h3>
              <p className="text-muted-foreground">
                Proven track record of delivering complex IT solutions that drive measurable business outcomes.
              </p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-accent mb-2">24/7</div>
              <h3 className="font-bold text-lg mb-2">Support Available</h3>
              <p className="text-muted-foreground">
                Round-the-clock monitoring and support to ensure your systems run smoothly without interruption.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications & Partnerships */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold mb-16 text-center">Certifications & Partnerships</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h3 className="font-bold text-xl mb-6">Industry Certifications</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-accent rounded-full"></span>
                  <span>ISO 27001 - Information Security Management</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-accent rounded-full"></span>
                  <span>Cisco Certified Network Professional</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-accent rounded-full"></span>
                  <span>Microsoft Gold Partner</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-accent rounded-full"></span>
                  <span>CompTIA Security+ Certified</span>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-xl mb-6">Strategic Partnerships</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-accent rounded-full"></span>
                  <span>Leading cloud infrastructure providers</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-accent rounded-full"></span>
                  <span>Enterprise security solution vendors</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-accent rounded-full"></span>
                  <span>Data center and hosting partners</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-accent rounded-full"></span>
                  <span>Technology innovation leaders</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary/20 to-accent/20 border-y border-border">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Partner with Phoebe IT?</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Let's discuss how our expertise can transform your IT infrastructure and drive your business forward.
          </p>
          <a
            href="/contact"
            className="inline-block px-8 py-4 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition font-semibold text-lg"
          >
            Get in Touch
          </a>
        </div>
      </section>

      <Footer />
    </main>
  )
}
