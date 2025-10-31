import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Award, Users, Target, Zap } from "lucide-react";

export default function About() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            News & Events{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Phoebe IT
            </span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Transforming businesses through innovative IT solutions, trusted
            expertise, and unwavering commitment to excellence across the UAE.
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
