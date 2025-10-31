"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

interface CaseStudy {
  title: string
  description: string
  image: string
  category: string
}

const caseStudies: CaseStudy[] = [
  {
    title: "Digital Infrastructure Transformation",
    description: "Implemented enterprise-grade infrastructure for a leading UAE organization",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&h=400&fit=crop",
    category: "Infrastructure",
  },
  {
    title: "Cybersecurity Implementation",
    description: "Deployed comprehensive security solutions protecting critical assets",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=500&h=400&fit=crop",
    category: "Security",
  },
  {
    title: "Cloud Migration Project",
    description: "Successfully migrated legacy systems to modern cloud infrastructure",
    image: "https://images.unsplash.com/photo-1460925895917-adf4e565db18?w=500&h=400&fit=crop",
    category: "Cloud",
  },
  {
    title: "Data Center Optimization",
    description: "Optimized storage and data management for improved performance",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=400&fit=crop",
    category: "Storage",
  },
  {
    title: "Network Architecture Redesign",
    description: "Redesigned network infrastructure for enhanced reliability",
    image: "https://images.unsplash.com/photo-1516321318423-f06f70d504f0?w=500&h=400&fit=crop",
    category: "Networking",
  },
  {
    title: "Disaster Recovery Setup",
    description: "Implemented robust disaster recovery and business continuity solutions",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=500&h=400&fit=crop",
    category: "Recovery",
  },
]

export function CaseStudiesSlider() {
  const [current, setCurrent] = useState(0)
  const itemsPerView = 3

  const next = () => {
    setCurrent((prev) => (prev + 1) % Math.ceil(caseStudies.length / itemsPerView))
  }

  const prev = () => {
    setCurrent(
      (prev) =>
        (prev - 1 + Math.ceil(caseStudies.length / itemsPerView)) % Math.ceil(caseStudies.length / itemsPerView),
    )
  }

  const visibleStudies = caseStudies.slice(current * itemsPerView, current * itemsPerView + itemsPerView)

  return (
    <div className="relative">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {visibleStudies.map((study, index) => (
          <div
            key={index}
            className="group cursor-pointer rounded-lg overflow-hidden bg-card border border-border hover:border-accent transition"
          >
            <div className="relative h-48 overflow-hidden">
              <img
                src={study.image || "/placeholder.svg"}
                alt={study.title}
                className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <span className="absolute top-4 right-4 px-3 py-1 bg-accent text-accent-foreground text-sm rounded-full">
                {study.category}
              </span>
            </div>
            <div className="p-6">
              <h3 className="font-bold text-lg mb-2 group-hover:text-accent transition">{study.title}</h3>
              <p className="text-muted-foreground text-sm">{study.description}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation */}
      {Math.ceil(caseStudies.length / itemsPerView) > 1 && (
        <div className="flex justify-center gap-4 mt-8">
          <button
            onClick={prev}
            className="p-2 rounded-full border border-border hover:bg-card transition"
            aria-label="Previous"
          >
            <ChevronLeft size={20} />
          </button>
          <div className="flex gap-2 items-center">
            {Array.from({ length: Math.ceil(caseStudies.length / itemsPerView) }).map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-2 h-2 rounded-full transition ${i === current ? "bg-accent w-6" : "bg-muted"}`}
                aria-label={`Go to page ${i + 1}`}
              />
            ))}
          </div>
          <button
            onClick={next}
            className="p-2 rounded-full border border-border hover:bg-card transition"
            aria-label="Next"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      )}
    </div>
  )
}
