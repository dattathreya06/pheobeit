import type { ReactNode } from "react"

interface ServiceCardProps {
  icon: ReactNode
  title: string
  description: string
  features?: string[]
}

export function ServiceCard({ icon, title, description, features }: ServiceCardProps) {
  return (
    <div className="group bg-card border border-border rounded-lg p-6 hover:border-accent hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
      <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
        <div className="text-white">{icon}</div>
      </div>
      <h3 className="font-bold text-lg mb-2">{title}</h3>
      <p className="text-muted-foreground text-sm mb-4">{description}</p>
      {features && (
        <ul className="space-y-1">
          {features.map((feature, i) => (
            <li key={i} className="text-xs text-muted-foreground flex items-center gap-2">
              <span className="w-1 h-1 bg-accent rounded-full"></span>
              {feature}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
