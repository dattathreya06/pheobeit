import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Server, Network, Cloud, Shield, Zap, BarChart3 } from "lucide-react";

export default function InfrastructurePage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              {" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Security Survelliance
              </span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              Build a robust, scalable IT foundation with our comprehensive
              infrastructure services. From network architecture to cloud
              integration, we design systems that grow with your business.
            </p>
            <a
              href="/contact"
              className="inline-block px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition font-semibold"
            >
              Schedule Consultation
            </a>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl blur-3xl"></div>
            <div className="relative bg-card border border-border rounded-2xl p-8 backdrop-blur-sm">
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <Server className="text-accent" size={32} />
                  <div className="h-4 bg-muted rounded w-24 animate-pulse"></div>
                </div>
                <div className="flex items-center gap-4">
                  <Network className="text-accent" size={32} />
                  <div className="h-4 bg-muted rounded w-32 animate-pulse"></div>
                </div>
                <div className="flex items-center gap-4">
                  <Cloud className="text-accent" size={32} />
                  <div className="h-4 bg-muted rounded w-28 animate-pulse"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Services */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card/50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold mb-16 text-center">
            Our Infrastructure Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-background border border-border rounded-lg p-8 hover:border-accent transition">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center mb-4">
                <Network className="text-white" size={24} />
              </div>
              <h3 className="font-bold text-xl mb-3">
                Network Architecture & Design
              </h3>
              <p className="text-muted-foreground mb-4">
                We design and implement enterprise-grade networks optimized for
                performance, reliability, and security.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <span className="w-1 h-1 bg-accent rounded-full"></span>
                  LAN/WAN design and implementation
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1 h-1 bg-accent rounded-full"></span>
                  Network redundancy and failover
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1 h-1 bg-accent rounded-full"></span>
                  Structured cabling solutions
                </li>
              </ul>
            </div>

            <div className="bg-background border border-border rounded-lg p-8 hover:border-accent transition">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center mb-4">
                <Server className="text-white" size={24} />
              </div>
              <h3 className="font-bold text-xl mb-3">
                Server Management & Virtualization
              </h3>
              <p className="text-muted-foreground mb-4">
                Optimize your server infrastructure with virtualization,
                consolidation, and efficient resource management.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <span className="w-1 h-1 bg-accent rounded-full"></span>
                  VMware and Hyper-V solutions
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1 h-1 bg-accent rounded-full"></span>
                  Server provisioning and management
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1 h-1 bg-accent rounded-full"></span>
                  Performance monitoring and optimization
                </li>
              </ul>
            </div>

            <div className="bg-background border border-border rounded-lg p-8 hover:border-accent transition">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center mb-4">
                <Cloud className="text-white" size={24} />
              </div>
              <h3 className="font-bold text-xl mb-3">
                Cloud Integration & Migration
              </h3>
              <p className="text-muted-foreground mb-4">
                Seamlessly migrate to cloud platforms and integrate hybrid
                environments for maximum flexibility.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <span className="w-1 h-1 bg-accent rounded-full"></span>
                  AWS, Azure, and Google Cloud expertise
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1 h-1 bg-accent rounded-full"></span>
                  Migration planning and execution
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1 h-1 bg-accent rounded-full"></span>
                  Hybrid cloud architecture
                </li>
              </ul>
            </div>

            <div className="bg-background border border-border rounded-lg p-8 hover:border-accent transition">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center mb-4">
                <Shield className="text-white" size={24} />
              </div>
              <h3 className="font-bold text-xl mb-3">
                Disaster Recovery & Business Continuity
              </h3>
              <p className="text-muted-foreground mb-4">
                Ensure your business never stops with comprehensive disaster
                recovery and continuity planning.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <span className="w-1 h-1 bg-accent rounded-full"></span>
                  DR site setup and management
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1 h-1 bg-accent rounded-full"></span>
                  Backup and recovery solutions
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1 h-1 bg-accent rounded-full"></span>
                  Business continuity planning
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold mb-16 text-center">
            Why Choose Our Infrastructure Services?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center mx-auto mb-4">
                <Zap className="text-white" size={32} />
              </div>
              <h3 className="font-bold text-lg mb-2">High Performance</h3>
              <p className="text-muted-foreground">
                Optimized systems designed for speed, reliability, and maximum
                uptime to support your business operations.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center mx-auto mb-4">
                <BarChart3 className="text-white" size={32} />
              </div>
              <h3 className="font-bold text-lg mb-2">Scalability</h3>
              <p className="text-muted-foreground">
                Infrastructure that grows with your business, allowing you to
                scale resources up or down as needed.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center mx-auto mb-4">
                <Shield className="text-white" size={32} />
              </div>
              <h3 className="font-bold text-lg mb-2">Security First</h3>
              <p className="text-muted-foreground">
                Built-in security measures and compliance frameworks to protect
                your critical infrastructure and data.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary/20 to-accent/20 border-y border-border">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Modernize Your Infrastructure?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Let's build a foundation that supports your business growth and
            digital transformation.
          </p>
          <a
            href="/contact"
            className="inline-block px-8 py-4 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition font-semibold text-lg"
          >
            Start Your Infrastructure Journey
          </a>
        </div>
      </section>

      <Footer />
    </main>
  );
}
