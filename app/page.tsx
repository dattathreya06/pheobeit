import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { ServiceCard } from "@/components/service-card";
import { HeroSlider } from "@/components/hero-slider";
import {
  CaseStudiesSlider,
  ProjectsSlider,
  ClientsSlider,
  PartnersSlider,
} from "@/components/case-studies-slider";
import {
  Server,
  Shield,
  Database,
  Zap,
  Users,
  TrendingUp,
  Wifi,
  Lock,
  HardDrive,
  Eye,
  AlertCircle,
  Smartphone,
} from "lucide-react";
import Link from "next/link";
import { TestimonialsCarousel } from "@/components/testimonials-carousel";
import { StatsCounter } from "@/components/stats-counter";

export default function Home() {
  return (
    <main className="min-h-screen w-full bg-background">
      <Navigation />

      <section className="pt-20 pb-0 px-4 sm:px-6 lg:px-8 max-w-[2160px] mx-auto">
        <HeroSlider />
      </section>

      {/* About Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">About Phoebe IT</h2>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                Phoebe IT was founded with a mission to deliver comprehensive IT
                solutions with utmost quality and sincerity. Our team brings 20+
                years of global experience in cloud computing, cybersecurity,
                data management, infrastructure, networking, virtualization, and
                storage solutions.
              </p>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                As an ISO 9001:2015 certified company, we specialize in System
                Integration & Consulting, ELV & Automation Services, and IT
                supplies distribution. We serve enterprises and SMEs across the
                UAE with proven, reliable solutions.
              </p>
              <Link
                href="/about"
                className="inline-block px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition font-semibold"
              >
                Learn More About Us
              </Link>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=500&fit=crop"
                alt="About Phoebe IT"
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Key Highlights */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold mb-16 text-center">
            Why Choose Phoebe IT?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="flex gap-4 p-6 bg-card rounded-lg border border-border hover:border-accent transition">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-gradient-to-br from-secondary to-accent rounded-lg flex items-center justify-center">
                  <Zap className="text-white" size={24} />
                </div>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2">
                  Fast Growing System Integrator
                </h3>
                <p className="text-muted-foreground text-sm">
                  Rapidly expanding presence across UAE with proven track record
                </p>
              </div>
            </div>
            <div className="flex gap-4 p-6 bg-card rounded-lg border border-border hover:border-accent transition">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-gradient-to-br from-secondary to-accent rounded-lg flex items-center justify-center">
                  <Users className="text-white" size={24} />
                </div>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2">
                  End to End Solutions Provider
                </h3>
                <p className="text-muted-foreground text-sm">
                  Complete IT solutions from infrastructure to security
                </p>
              </div>
            </div>
            <div className="flex gap-4 p-6 bg-card rounded-lg border border-border hover:border-accent transition">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-gradient-to-br from-secondary to-accent rounded-lg flex items-center justify-center">
                  <TrendingUp className="text-white" size={24} />
                </div>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2">
                  Strategic Technology Partnerships
                </h3>
                <p className="text-muted-foreground text-sm">
                  Alliance with Tier 1 global technology vendors
                </p>
              </div>
            </div>
            <div className="flex gap-4 p-6 bg-card rounded-lg border border-border hover:border-accent transition">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-gradient-to-br from-secondary to-accent rounded-lg flex items-center justify-center">
                  <Shield className="text-white" size={24} />
                </div>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2">
                  Approved Reseller Status
                </h3>
                <p className="text-muted-foreground text-sm">
                  Listed & approved reseller with Tier 1 distributors
                </p>
              </div>
            </div>
            <div className="flex gap-4 p-6 bg-card rounded-lg border border-border hover:border-accent transition">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-gradient-to-br from-secondary to-accent rounded-lg flex items-center justify-center">
                  <Smartphone className="text-white" size={24} />
                </div>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2">
                  Emerging Technologies Focus
                </h3>
                <p className="text-muted-foreground text-sm">
                  Focused on latest technologies and innovative solutions
                </p>
              </div>
            </div>
            <div className="flex gap-4 p-6 bg-card rounded-lg border border-border hover:border-accent transition">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-gradient-to-br from-secondary to-accent rounded-lg flex items-center justify-center">
                  <Wifi className="text-white" size={24} />
                </div>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2">
                  Multi-Location Operations
                </h3>
                <p className="text-muted-foreground text-sm">
                  Operations from Dubai, Abu Dhabi, RAK & Hyderabad
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary/10 to-accent/10">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold mb-16 text-center">Our Impact</h2>
          <StatsCounter />
        </div>
      </section>

      {/* Case Studies Slider */}
      <section className="py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Services & Solutions</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Proven success stories from our enterprise clients
            </p>
          </div>
          <CaseStudiesSlider />
        </div>
      </section>

      <section className=" px-4 sm:px-6 lg:px-8">
        <ClientsSlider />
      </section>

      <section className="py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Our Projects</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Proven success stories from our enterprise clients
            </p>
          </div>
          <ProjectsSlider />
        </div>
      </section>

      <section className=" px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <PartnersSlider />
        </div>
      </section>

      {/* Services Overview */}
      {/* <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Our Services</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Comprehensive IT solutions tailored to your business needs
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <ServiceCard
              icon={<Server size={24} />}
              title="Infrastructure Solutions"
              description="Enterprise-grade networks, servers, and structured cabling"
              features={[
                "Network Architecture",
                "Server Management",
                "Cloud Integration",
                "Disaster Recovery",
              ]}
            />
            <ServiceCard
              icon={<Shield size={24} />}
              title="Cybersecurity"
              description="Advanced threat detection and comprehensive security frameworks"
              features={[
                "Penetration Testing",
                "24/7 Monitoring",
                "Compliance Management",
                "Incident Response",
              ]}
            />
            <ServiceCard
              icon={<Database size={24} />}
              title="Storage & Data Management"
              description="Secure, reliable data storage across on-premise and cloud"
              features={[
                "NAS Solutions",
                "Backup & Recovery",
                "Data Tiering",
                "Encryption",
              ]}
            />
          </div>
        </div>
      </section> */}

      {/* Extended Services Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card/50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold mb-16 text-center">
            Complete Service Portfolio
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Link
              href="/services/infrastructure"
              className="group p-6 bg-background rounded-lg border border-border hover:border-accent transition"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-secondary to-accent rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition">
                <Wifi className="text-white" size={24} />
              </div>
              <h3 className="font-bold text-lg mb-2 group-hover:text-accent transition">
                Telecommunication
              </h3>
              <p className="text-muted-foreground text-sm mb-4">
                Network design, implementation, and structured cabling solutions
              </p>
              <span className="text-accent text-sm font-semibold">
                Learn More →
              </span>
            </Link>

            <Link
              href="/services/storage"
              className="group p-6 bg-background rounded-lg border border-border hover:border-accent transition"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-secondary to-accent rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition">
                <HardDrive className="text-white" size={24} />
              </div>
              <h3 className="font-bold text-lg mb-2 group-hover:text-accent transition">
                Storage Solutions
              </h3>
              <p className="text-muted-foreground text-sm mb-4">
                NAS, enterprise storage, and cloud storage solutions
              </p>
              <span className="text-accent text-sm font-semibold">
                Learn More →
              </span>
            </Link>

            <Link
              href="/services/cybersecurity"
              className="group p-6 bg-background rounded-lg border border-border hover:border-accent transition"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-secondary to-accent rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition">
                <Eye className="text-white" size={24} />
              </div>
              <h3 className="font-bold text-lg mb-2 group-hover:text-accent transition">
                Security & Surveillance
              </h3>
              <p className="text-muted-foreground text-sm mb-4">
                CCTV, access control, and video management systems
              </p>
              <span className="text-accent text-sm font-semibold">
                Learn More →
              </span>
            </Link>

            <Link
              href="/services/cybersecurity"
              className="group p-6 bg-background rounded-lg border border-border hover:border-accent transition"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-secondary to-accent rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition">
                <Lock className="text-white" size={24} />
              </div>
              <h3 className="font-bold text-lg mb-2 group-hover:text-accent transition">
                Information Security
              </h3>
              <p className="text-muted-foreground text-sm mb-4">
                Data loss prevention, encryption, and endpoint protection
              </p>
              <span className="text-accent text-sm font-semibold">
                Learn More →
              </span>
            </Link>

            <Link
              href="/services/infrastructure"
              className="group p-6 bg-background rounded-lg border border-border hover:border-accent transition"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-secondary to-accent rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition">
                <AlertCircle className="text-white" size={24} />
              </div>
              <h3 className="font-bold text-lg mb-2 group-hover:text-accent transition">
                Managed Services
              </h3>
              <p className="text-muted-foreground text-sm mb-4">
                24/7 monitoring, support, and proactive management
              </p>
              <span className="text-accent text-sm font-semibold">
                Learn More →
              </span>
            </Link>

            <Link
              href="/services/infrastructure"
              className="group p-6 bg-background rounded-lg border border-border hover:border-accent transition"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-secondary to-accent rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition">
                <Database className="text-white" size={24} />
              </div>
              <h3 className="font-bold text-lg mb-2 group-hover:text-accent transition">
                IT Supplies & Distribution
              </h3>
              <p className="text-muted-foreground text-sm mb-4">
                Hardware, software, and technology products distribution
              </p>
              <span className="text-accent text-sm font-semibold">
                Learn More →
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-5 px-4 sm:px-6 lg:px-8 bg-card/50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">
            What Our Clients Say
          </h2>
          <TestimonialsCarousel />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary/20 to-accent/20 border-y border-border">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Transform Your IT?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Let's discuss how Phoebe IT can help your business succeed with
            reliable, secure technology solutions.
          </p>
          <Link
            href="/contact"
            className="inline-block px-8 py-4 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition font-semibold text-lg"
          >
            Contact Us Today
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
