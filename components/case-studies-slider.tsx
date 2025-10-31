// components/Sliders.tsx
"use client";

import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
// ========================================
// 1. ORIGINAL CASE STUDIES SLIDER (UNCHANGED)
// ========================================
interface CaseStudy {
  title: string;
  description: string;
  image: string;
  category: string;
}

const caseStudies: CaseStudy[] = [
  // === Cloud Solutions ===
  {
    title: "Cloud Infrastructure Monitoring",
    description:
      "Real-time monitoring and analytics for optimized cloud performance",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=500&h=400&fit=crop",
    category: "Cloud Solutions",
  },
  {
    title: "Cloud Infrastructure Security",
    description:
      "Multi-layered security framework for cloud-native environments",
    image:
      "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=500&h=400&fit=crop",
    category: "Cloud Solutions",
  },
  {
    title: "Cloud Service Model Adoption",
    description: "Strategic IaaS, PaaS, and SaaS implementation roadmap",
    image:
      "https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?w=500&h=400&fit=crop",
    category: "Cloud Solutions",
  },
  {
    title: "Scalability & Auto-Scaling Solutions",
    description: "Dynamic scaling infrastructure for growing business demands",
    image:
      "https://images.unsplash.com/photo-1460925895917-adf4e565db18?w=500&h=400&fit=crop",
    category: "Cloud Solutions",
  },

  // === Audio Visual System ===
  {
    title: "Digital Signage & Commercial Displays",
    description:
      "High-impact digital display networks for retail and corporate spaces",
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bc168240?w=500&h=400&fit=crop",
    category: "Audio Visual System",
  },
  {
    title: "Audio / Video Intercom Systems",
    description: "Secure and seamless communication with modern AV intercoms",
    image:
      "https://images.unsplash.com/photo-1581092580493-6d91f0f6c10b?w=500&h=400&fit=crop",
    category: "Audio Visual System",
  },
  {
    title: "Public Address System Deployment",
    description: "Crystal-clear audio distribution across large venues",
    image:
      "https://images.unsplash.com/photo-1516280440614-37939bbcd8c8?w=500&h=400&fit=crop",
    category: "Audio Visual System",
  },
  {
    title: "Queue Management System",
    description: "Streamlined customer flow with digital queue and ticketing",
    image:
      "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=500&h=400&fit=crop",
    category: "Audio Visual System",
  },

  // === Managed Services ===
  {
    title: "Annual Maintenance Contracts (AMC)",
    description:
      "Proactive support and maintenance for uninterrupted operations",
    image:
      "https://images.unsplash.com/photo-1581092160605-3e7d6e763d59?w=500&h=400&fit=crop",
    category: "Managed Services",
  },
  {
    title: "End User Services and Support",
    description: "24/7 helpdesk and on-site support for enterprise users",
    image:
      "https://images.unsplash.com/photo-1596526131083-e751bb80b6e7?w=500&h=400&fit=crop",
    category: "Managed Services",
  },
  {
    title: "Training and Awareness Programs",
    description: "Customized tech training for staff efficiency and compliance",
    image:
      "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=500&h=400&fit=crop",
    category: "Managed Services",
  },
  {
    title: "Hardware Parts Sales & Service",
    description: "Genuine spare parts supply and expert repair services",
    image:
      "https://images.unsplash.com/photo-1581093588401-fbb62d04bf98?w=500&h=400&fit=crop",
    category: "Managed Services",
  },

  // === Smart Parking ===
  {
    title: "Parking Management System",
    description: "End-to-end automated parking operations and revenue control",
    image:
      "https://images.unsplash.com/photo-1533105079780-92b9be482077?w=500&h=400&fit=crop",
    category: "Smart Parking",
  },
  {
    title: "Parking Guidance System",
    description: "LED indicators and sensors for real-time space availability",
    image:
      "https://images.unsplash.com/photo-1583121273637-2d121df1d1b3?w=500&h=400&fit=crop",
    category: "Smart Parking",
  },
  {
    title: "Gate Barrier System",
    description: "Automated boom barriers with ANPR and RFID integration",
    image:
      "https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?w=500&h=400&fit=crop",
    category: "Smart Parking",
  },
  {
    title: "Pedestrian Gate / Turnstiles",
    description:
      "Secure access control with full-height and waist-high turnstiles",
    image:
      "https://images.unsplash.com/photo-1542744094-3d0c15e7b77f?w=500&h=400&fit=crop",
    category: "Smart Parking",
  },

  // === Infrastructure Solution ===
  {
    title: "Firewalls & Unified Threat Management",
    description: "Next-gen firewalls with IPS, VPN, and threat intelligence",
    image:
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=500&h=400&fit=crop",
    category: "Infrastructure Solution",
  },
  {
    title: "Virtualization & Multi-Tenancy",
    description: "VMware/Hyper-V environments with secure tenant isolation",
    image:
      "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=500&h=400&fit=crop",
    category: "Infrastructure Solution",
  },

  // === Telecommunication ===
  {
    title: "Network Design and Implementation",
    description: "Enterprise-grade LAN/WAN design with redundancy",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f70d504f0?w=500&h=400&fit=crop",
    category: "Telecommunication",
  },
  {
    title: "Structured Cabling",
    description: "Cat6/Cat6A/Fiber optic cabling for high-speed connectivity",
    image:
      "https://images.unsplash.com/photo-1621607512214-6829748016e4?w=500&h=400&fit=crop",
    category: "Telecommunication",
  },
  {
    title: "Digital & Analogue Transmission Support",
    description: "Seamless integration of legacy and modern comms systems",
    image:
      "https://images.unsplash.com/photo-1581093450021-8e17b58439b4?w=500&h=400&fit=crop",
    category: "Telecommunication",
  },

  // === Storage Solutions ===
  {
    title: "Network Attached Storage (NAS)",
    description: "High-performance file sharing and backup solutions",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=500&h=400&fit=crop",
    category: "Storage Solutions",
  },
  {
    title: "Enterprise Data Storage Systems",
    description: "SAN and hyper-converged storage for mission-critical data",
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&h=400&fit=crop",
    category: "Storage Solutions",
  },
  {
    title: "Cloud Storage – Public/Private/Hybrid",
    description: "Flexible, secure, and scalable cloud storage architectures",
    image:
      "https://images.unsplash.com/photo-1497215728101-856f4ea42175?w=500&h=400&fit=crop",
    category: "Storage Solutions",
  },
];

export function CaseStudiesSlider() {
  const [current, setCurrent] = useState(0);
  const itemsPerView = 3;

  const next = () => {
    setCurrent(
      (prev) => (prev + 1) % Math.ceil(caseStudies.length / itemsPerView)
    );
  };

  const prev = () => {
    setCurrent(
      (prev) =>
        (prev - 1 + Math.ceil(caseStudies.length / itemsPerView)) %
        Math.ceil(caseStudies.length / itemsPerView)
    );
  };

  const visibleStudies = caseStudies.slice(
    current * itemsPerView,
    current * itemsPerView + itemsPerView
  );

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
              <h3 className="font-bold text-lg mb-2 group-hover:text-accent transition">
                {study.title}
              </h3>
              <p className="text-muted-foreground text-sm">
                {study.description}
              </p>
            </div>
          </div>
        ))}
      </div>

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
            {Array.from({
              length: Math.ceil(caseStudies.length / itemsPerView),
            }).map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-2 h-2 rounded-full transition ${
                  i === current ? "bg-accent w-6" : "bg-muted"
                }`}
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
  );
}

// ========================================
// 2. REUSABLE IMAGE SLIDER (Projects, Clients, Partners)
// ========================================
interface ImageItem {
  src: string;
  alt?: string;
  caption?: string;
}

interface ImageSliderProps {
  items: ImageItem[];
  itemsPerView?: number;
  autoPlay?: number;
  showCaption?: boolean;
}

function ImageSliderBase({
  items,
  itemsPerView = 3,
  autoPlay = 0,
  showCaption = true,
}: ImageSliderProps) {
  const [current, setCurrent] = useState(0);
  const pages = Math.ceil(items.length / itemsPerView);

  useEffect(() => {
    if (autoPlay <= 0 || pages <= 1) return;
    const id = setInterval(() => {
      setCurrent((c) => (c + 1) % pages);
    }, autoPlay);
    return () => clearInterval(id);
  }, [autoPlay, pages]);

  const next = () => setCurrent((c) => (c + 1) % pages);
  const prev = () => setCurrent((c) => (c - 1 + pages) % pages);

  const visible = items.slice(
    current * itemsPerView,
    current * itemsPerView + itemsPerView
  );

  if (items.length === 0) return null;

  return (
    <div className="relative">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {visible.map((item, idx) => (
          <div
            key={idx}
            className="group rounded-lg overflow-hidden bg-card border border-border hover:border-accent transition"
          >
            <div className="relative h-56 overflow-hidden">
              <img
                src={item.src}
                alt={item.alt ?? "slide"}
                className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
              />
            </div>
            {showCaption && (item.caption || item.alt) && (
              <div className="p-4 text-center">
                <p className="text-sm text-muted-foreground">
                  {item.caption ?? item.alt}
                </p>
              </div>
            )}
          </div>
        ))}
      </div>

      {pages > 1 && (
        <div className="flex justify-center gap-4 mt-8">
          <button
            onClick={prev}
            className="p-2 rounded-full border border-border hover:bg-card transition"
            aria-label="Previous"
          >
            <ChevronLeft size={20} />
          </button>

          <div className="flex gap-2 items-center">
            {Array.from({ length: pages }).map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-2 h-2 rounded-full transition ${
                  i === current ? "bg-accent w-6" : "bg-muted"
                }`}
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
  );
}

// ========================================
// 3. LOGO SLIDER (Clients & Partners – Screenshot Style)
// ========================================
interface LogoItem {
  src: string;
  alt: string;
}

interface LogoSliderProps {
  items: LogoItem[];
  title: string;
  itemsPerView?: number;
  autoPlay?: number;
}

function LogoSlider({
  items,
  title,
  itemsPerView = 5,
  autoPlay = 0,
}: LogoSliderProps) {
  const [current, setCurrent] = useState(0);
  const pages = Math.ceil(items.length / itemsPerView);

  useEffect(() => {
    if (autoPlay <= 0 || pages <= 1) return;
    const id = setInterval(() => setCurrent((c) => (c + 1) % pages), autoPlay);
    return () => clearInterval(id);
  }, [autoPlay, pages]);

  const next = () => setCurrent((c) => (c + 1) % pages);
  const prev = () => setCurrent((c) => (c - 1 + pages) % pages);

  const visible = items.slice(
    current * itemsPerView,
    current * itemsPerView + itemsPerView
  );

  if (items.length === 0) return null;

  return (
    <section className="py-12">
      <h2 className="text-3xl font-bold text-center mb-10 uppercase tracking-wider">
        {title}
      </h2>
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {visible.map((item, idx) => (
            <div
              key={idx}
              className="flex items-center justify-center p-6 bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition h-32"
            >
              <img
                src={item.src}
                alt={item.alt}
                className="max-w-full max-h-full object-contain"
              />
            </div>
          ))}
        </div>

        {pages > 1 && (
          <div className="flex justify-center gap-3 mt-8">
            <button
              onClick={prev}
              className="p-2 rounded-full border border-gray-300 hover:bg-gray-50 transition"
              aria-label="Previous"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={next}
              className="p-2 rounded-full border border-gray-300 hover:bg-gray-50 transition"
              aria-label="Next"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

// ========================================
// 4. CLIENTS SLIDER – Real Logos
// ========================================
const clientLogos: LogoItem[] = [
  {
    src: "/images/clients/bicc.png",
    alt: "BICC",
  },
  {
    src: "/images/clients/dubai-cares.png",
    alt: "Dubai cares",
  },
  {
    src: "/images/clients/electric.png",
    alt: "Electrics",
  },
  {
    src: "/images/clients/emerates.png",
    alt: "Emerates",
  },
  {
    src: "/images/clients/engine.png",
    alt: "Engine",
  },
  {
    src: "/images/clients/gems.png",
    alt: "gems",
  },
  {
    src: "/images/clients/hamriyah-1.png",
    alt: "Hamriyah",
  },
  {
    src: "/images/clients/nbq.png",
    alt: "NBQ",
  },
];

export function ClientsSlider() {
  return (
    <LogoSlider
      items={clientLogos}
      title="Our Clients"
      itemsPerView={5}
      autoPlay={5000}
    />
  );
}

// ========================================
// 5. PARTNERS SLIDER – Real Logos
// ========================================
const partnerLogos: LogoItem[] = [
  {
    src: "/images/partners/abb.png",
    alt: "ABB",
  },
  {
    src: "/images/partners/aruba.png",
    alt: "Aruba",
  },
  {
    src: "/images/partners/broadcom.png",
    alt: "Broadcom",
  },
  {
    src: "/images/partners/hewlett-packard-enterprise.png",
    alt: "hewlett-packard-enterprise",
  },
  {
    src: "/images/partners/proofpoint.png",
    alt: "ProofPoint",
  },
  {
    src: "/images/partners/ruckus.png",
    alt: "Ruckus",
  },
  {
    src: "/images/partners/symantec-new.png",
    alt: "Symanticnew",
  },
  {
    src: "/images/partners/synology.png",
    alt: "Synology",
  },
  {
    src: "/images/partners/veritas.png",
    alt: "Veritas",
  },
];

export function PartnersSlider() {
  return (
    <LogoSlider
      items={partnerLogos}
      title="Strategic Partners"
      itemsPerView={5}
      autoPlay={5000}
    />
  );
}

// ========================================
// 6. PROJECTS SLIDER (Unchanged)
// ========================================
const projectItems: ImageItem[] = [
  { src: "images/projects/project1.jpg", caption: "Residential Project" },
  { src: "images/projects/project2.jpg", caption: "Residential Project" },
  { src: "images/projects/project3.jpg", caption: "Residential Project" },
  { src: "images/projects/project4.jpg", caption: "Residential Project" },
  { src: "images/projects/project5.jpg", caption: "Residential Project" },
];

export function ProjectsSlider() {
  return (
    <ImageSliderBase items={projectItems} itemsPerView={3} autoPlay={4000} />
  );
}
