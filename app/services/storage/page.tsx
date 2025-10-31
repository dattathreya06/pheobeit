import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Database, HardDrive, Lock, Zap, BarChart3, Shield } from "lucide-react"

export default function StoragePage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Secure & Scalable{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Storage Solutions
              </span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              Manage your data efficiently with enterprise-grade storage solutions. From on-premise NAS to cloud
              storage, we provide secure, reliable, and scalable options.
            </p>
            <a
              href="/contact"
              className="inline-block px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition font-semibold"
            >
              Explore Storage Options
            </a>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl blur-3xl"></div>
            <div className="relative bg-card border border-border rounded-2xl p-8 backdrop-blur-sm">
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <Database className="text-accent" size={32} />
                  <div className="h-4 bg-muted rounded w-24 animate-pulse"></div>
                </div>
                <div className="flex items-center gap-4">
                  <HardDrive className="text-accent" size={32} />
                  <div className="h-4 bg-muted rounded w-32 animate-pulse"></div>
                </div>
                <div className="flex items-center gap-4">
                  <Lock className="text-accent" size={32} />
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
          <h2 className="text-4xl font-bold mb-16 text-center">Our Storage & Data Management Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-background border border-border rounded-lg p-8 hover:border-accent transition">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center mb-4">
                <HardDrive className="text-white" size={24} />
              </div>
              <h3 className="font-bold text-xl mb-3">NAS & SAN Solutions</h3>
              <p className="text-muted-foreground mb-4">
                High-performance network and storage area networks for centralized data management and access.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <span className="w-1 h-1 bg-accent rounded-full"></span>
                  Enterprise NAS systems
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1 h-1 bg-accent rounded-full"></span>
                  SAN architecture and implementation
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1 h-1 bg-accent rounded-full"></span>
                  Storage performance optimization
                </li>
              </ul>
            </div>

            <div className="bg-background border border-border rounded-lg p-8 hover:border-accent transition">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center mb-4">
                <Database className="text-white" size={24} />
              </div>
              <h3 className="font-bold text-xl mb-3">Backup & Disaster Recovery</h3>
              <p className="text-muted-foreground mb-4">
                Comprehensive backup solutions with rapid recovery capabilities to protect your critical data.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <span className="w-1 h-1 bg-accent rounded-full"></span>
                  Automated backup systems
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1 h-1 bg-accent rounded-full"></span>
                  Incremental and differential backups
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1 h-1 bg-accent rounded-full"></span>
                  Rapid recovery time objectives (RTO)
                </li>
              </ul>
            </div>

            <div className="bg-background border border-border rounded-lg p-8 hover:border-accent transition">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center mb-4">
                <Lock className="text-white" size={24} />
              </div>
              <h3 className="font-bold text-xl mb-3">Data Encryption & Security</h3>
              <p className="text-muted-foreground mb-4">
                Protect sensitive data with advanced encryption and security protocols at rest and in transit.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <span className="w-1 h-1 bg-accent rounded-full"></span>
                  AES-256 encryption standards
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1 h-1 bg-accent rounded-full"></span>
                  Key management systems
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1 h-1 bg-accent rounded-full"></span>
                  Secure data destruction
                </li>
              </ul>
            </div>

            <div className="bg-background border border-border rounded-lg p-8 hover:border-accent transition">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center mb-4">
                <BarChart3 className="text-white" size={24} />
              </div>
              <h3 className="font-bold text-xl mb-3">Data Tiering & Optimization</h3>
              <p className="text-muted-foreground mb-4">
                Optimize storage costs by intelligently tiering data across different storage media.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <span className="w-1 h-1 bg-accent rounded-full"></span>
                  Automated data tiering policies
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1 h-1 bg-accent rounded-full"></span>
                  Cost optimization strategies
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1 h-1 bg-accent rounded-full"></span>
                  Storage capacity planning
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold mb-16 text-center">Why Choose Our Storage Solutions?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center mx-auto mb-4">
                <Shield className="text-white" size={32} />
              </div>
              <h3 className="font-bold text-lg mb-2">Data Protection</h3>
              <p className="text-muted-foreground">
                Enterprise-grade security and redundancy ensure your data is always protected and accessible.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center mx-auto mb-4">
                <Zap className="text-white" size={32} />
              </div>
              <h3 className="font-bold text-lg mb-2">High Performance</h3>
              <p className="text-muted-foreground">
                Fast access speeds and optimized throughput for demanding applications and workloads.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center mx-auto mb-4">
                <BarChart3 className="text-white" size={32} />
              </div>
              <h3 className="font-bold text-lg mb-2">Cost Efficiency</h3>
              <p className="text-muted-foreground">
                Optimize storage spending with intelligent tiering and capacity planning strategies.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary/20 to-accent/20 border-y border-border">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Optimize Your Data Storage Today</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Let's design a storage solution that meets your performance, security, and budget requirements.
          </p>
          <a
            href="/contact"
            className="inline-block px-8 py-4 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition font-semibold text-lg"
          >
            Get Storage Consultation
          </a>
        </div>
      </section>

      <Footer />
    </main>
  )
}
