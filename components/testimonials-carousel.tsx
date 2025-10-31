"use client"

import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight, Star } from "lucide-react"

const testimonials = [
  {
    id: 1,
    name: "Ahmed Al-Mansouri",
    company: "Tech Innovations LLC",
    role: "IT Director",
    content:
      "Phoebe IT transformed our infrastructure completely. Their team was professional, responsive, and delivered exactly what we needed. Highly recommended!",
    rating: 5,
  },
  {
    id: 2,
    name: "Fatima Al-Zahra",
    company: "Global Finance Group",
    role: "Chief Information Officer",
    content:
      "The cybersecurity solutions implemented by Phoebe IT have given us complete peace of mind. Their 24/7 monitoring is exceptional.",
    rating: 5,
  },
  {
    id: 3,
    name: "Mohammed Al-Qasimi",
    company: "Emirates Manufacturing Co.",
    role: "Operations Manager",
    content:
      "Outstanding service and support. The storage solutions have improved our data management efficiency by 40%. Great partnership!",
    rating: 5,
  },
]

export function TestimonialsCarousel() {
  const [current, setCurrent] = useState(0)
  const [autoPlay, setAutoPlay] = useState(true)

  useEffect(() => {
    if (!autoPlay) return

    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [autoPlay])

  const next = () => {
    setCurrent((prev) => (prev + 1) % testimonials.length)
    setAutoPlay(false)
  }

  const prev = () => {
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length)
    setAutoPlay(false)
  }

  const testimonial = testimonials[current]

  return (
    <div
      className="bg-card border border-border rounded-lg p-8 md:p-12 relative"
      onMouseEnter={() => setAutoPlay(false)}
      onMouseLeave={() => setAutoPlay(true)}
    >
      <div className="flex gap-1 mb-6">
        {[...Array(testimonial.rating)].map((_, i) => (
          <Star key={i} size={20} className="fill-accent text-accent" />
        ))}
      </div>

      <p className="text-lg text-muted-foreground mb-8 leading-relaxed">"{testimonial.content}"</p>

      <div className="flex items-center justify-between">
        <div>
          <p className="font-bold text-lg">{testimonial.name}</p>
          <p className="text-sm text-muted-foreground">{testimonial.role}</p>
          <p className="text-sm text-accent">{testimonial.company}</p>
        </div>

        <div className="flex gap-2">
          <button onClick={prev} className="p-2 hover:bg-muted rounded-lg transition" aria-label="Previous testimonial">
            <ChevronLeft size={24} />
          </button>
          <button onClick={next} className="p-2 hover:bg-muted rounded-lg transition" aria-label="Next testimonial">
            <ChevronRight size={24} />
          </button>
        </div>
      </div>

      {/* Indicators */}
      <div className="flex gap-2 mt-6 justify-center">
        {testimonials.map((_, i) => (
          <button
            key={i}
            onClick={() => {
              setCurrent(i)
              setAutoPlay(false)
            }}
            className={`w-2 h-2 rounded-full transition ${i === current ? "bg-accent w-8" : "bg-muted"}`}
            aria-label={`Go to testimonial ${i + 1}`}
          />
        ))}
      </div>
    </div>
  )
}
