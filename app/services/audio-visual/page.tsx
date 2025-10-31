import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import {
  Shield,
  AlertTriangle,
  Lock,
  Eye,
  Zap,
  TrendingUp,
} from "lucide-react";

export default function CybersecurityPage() {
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
                Audio Visual System
              </span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              Protect your business from evolving cyber threats with our
              comprehensive security framework. We provide 24/7 monitoring,
              threat detection, and rapid incident response.
            </p>
            <a
              href="/contact"
              className="inline-block px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition font-semibold"
            >
              Get Security Assessment
            </a>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl blur-3xl"></div>
            <div className="relative bg-card border border-border rounded-2xl p-8 backdrop-blur-sm">
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <Shield className="text-accent" size={32} />
                  <div className="h-4 bg-muted rounded w-24 animate-pulse"></div>
                </div>
                <div className="flex items-center gap-4">
                  <Eye className="text-accent" size={32} />
                  <div className="h-4 bg-muted rounded w-32 animate-pulse"></div>
                </div>
                <div className="flex items-center gap-4">
                  <AlertTriangle className="text-accent" size={32} />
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
            Our Cybersecurity Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-background border border-border rounded-lg p-8 hover:border-accent transition">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center mb-4">
                <Eye className="text-white" size={24} />
              </div>
              <h3 className="font-bold text-xl mb-3">
                24/7 Threat Monitoring & Detection
              </h3>
              <p className="text-muted-foreground mb-4">
                Continuous monitoring of your systems with advanced threat
                detection and real-time alerting.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <span className="w-1 h-1 bg-accent rounded-full"></span>
                  Security Information and Event Management (SIEM)
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1 h-1 bg-accent rounded-full"></span>
                  Intrusion Detection and Prevention Systems
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1 h-1 bg-accent rounded-full"></span>
                  Endpoint Detection and Response (EDR)
                </li>
              </ul>
            </div>

            <div className="bg-background border border-border rounded-lg p-8 hover:border-accent transition">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center mb-4">
                <AlertTriangle className="text-white" size={24} />
              </div>
              <h3 className="font-bold text-xl mb-3">
                Penetration Testing & Vulnerability Assessment
              </h3>
              <p className="text-muted-foreground mb-4">
                Identify and remediate security weaknesses before attackers can
                exploit them.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <span className="w-1 h-1 bg-accent rounded-full"></span>
                  External and internal penetration testing
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1 h-1 bg-accent rounded-full"></span>
                  Vulnerability scanning and assessment
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1 h-1 bg-accent rounded-full"></span>
                  Remediation recommendations and support
                </li>
              </ul>
            </div>

            <div className="bg-background border border-border rounded-lg p-8 hover:border-accent transition">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center mb-4">
                <Lock className="text-white" size={24} />
              </div>
              <h3 className="font-bold text-xl mb-3">
                Compliance & Risk Management
              </h3>
              <p className="text-muted-foreground mb-4">
                Ensure your organization meets regulatory requirements and
                industry standards.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <span className="w-1 h-1 bg-accent rounded-full"></span>
                  ISO 27001, NIST, and PCI-DSS compliance
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1 h-1 bg-accent rounded-full"></span>
                  Risk assessment and management
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1 h-1 bg-accent rounded-full"></span>
                  Compliance audits and reporting
                </li>
              </ul>
            </div>

            <div className="bg-background border border-border rounded-lg p-8 hover:border-accent transition">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center mb-4">
                <Zap className="text-white" size={24} />
              </div>
              <h3 className="font-bold text-xl mb-3">
                Incident Response & Recovery
              </h3>
              <p className="text-muted-foreground mb-4">
                Rapid response to security incidents with forensic analysis and
                recovery support.
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <span className="w-1 h-1 bg-accent rounded-full"></span>
                  24/7 incident response team
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1 h-1 bg-accent rounded-full"></span>
                  Digital forensics and investigation
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1 h-1 bg-accent rounded-full"></span>
                  Post-incident analysis and prevention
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
            Why Our Cybersecurity Services?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center mx-auto mb-4">
                <Shield className="text-white" size={32} />
              </div>
              <h3 className="font-bold text-lg mb-2">Proactive Protection</h3>
              <p className="text-muted-foreground">
                Stay ahead of threats with continuous monitoring, threat
                intelligence, and proactive security measures.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="text-white" size={32} />
              </div>
              <h3 className="font-bold text-lg mb-2">Expert Team</h3>
              <p className="text-muted-foreground">
                Certified security professionals with years of experience in
                threat detection and incident response.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center mx-auto mb-4">
                <Lock className="text-white" size={32} />
              </div>
              <h3 className="font-bold text-lg mb-2">Peace of Mind</h3>
              <p className="text-muted-foreground">
                Comprehensive security coverage that protects your business,
                data, and reputation from cyber threats.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary/20 to-accent/20 border-y border-border">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">
            Strengthen Your Security Posture Today
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Don't wait for a breach. Let's assess your security and build a
            comprehensive protection strategy.
          </p>
          <a
            href="/contact"
            className="inline-block px-8 py-4 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition font-semibold text-lg"
          >
            Schedule Security Assessment
          </a>
        </div>
      </section>

      <Footer />
    </main>
  );
}
