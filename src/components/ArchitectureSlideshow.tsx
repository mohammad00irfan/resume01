import { useState, useEffect, useCallback } from 'react'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'

interface Slide {
  image: string
  title: string
  description: string
}

const slides: Slide[] = [
  {
    image: '/arch-1.jpg',
    title: 'Java CI/CD Pipeline',
    description: 'Automated build and deployment pipeline using Jenkins, Maven, and Apache Tomcat on AWS infrastructure provisioned with Terraform.',
  },
  {
    image: '/arch-2.jpg',
    title: 'DevSecOps Pipeline',
    description: 'Complete security-integrated CI/CD with SonarQube code analysis, Trivy vulnerability scanning, ArgoCD GitOps, and EKS deployment.',
  },
  {
    image: '/arch-3.jpg',
    title: 'DevOps Platform Ecosystem',
    description: 'Comprehensive DevOps toolchain including Ansible, Docker, Kubernetes, Terraform, Jenkins, Nginx, and PostgreSQL integration.',
  },
  {
    image: '/arch-4.jpg',
    title: 'EKS Cluster Architecture',
    description: 'Kubernetes deployment on EKS with Nginx ingress controller, persistent volumes, Prometheus monitoring, and Grafana dashboards.',
  },
]

const ArchitectureSlideshow = () => {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)
  const [isVisible, setIsVisible] = useState(false)

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }, [])

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }, [])

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
  }

  // Auto-play
  useEffect(() => {
    if (!isPlaying) return

    const interval = setInterval(() => {
      nextSlide()
    }, 5000)

    return () => clearInterval(interval)
  }, [isPlaying, nextSlide])

  // Visibility observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting)
      },
      { threshold: 0.2 }
    )

    const element = document.getElementById('architecture-slideshow')
    if (element) {
      observer.observe(element)
    }

    return () => observer.disconnect()
  }, [])

  // Pause when not visible
  useEffect(() => {
    if (!isVisible) {
      setIsPlaying(false)
    } else {
      setIsPlaying(true)
    }
  }, [isVisible])

  return (
    <div
      id="architecture-slideshow"
      className="relative w-full max-w-5xl mx-auto"
    >
      {/* Main Slide Container */}
      <div className="relative aspect-video rounded-2xl overflow-hidden glass">
        {/* Slides */}
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-all duration-700 ${
              index === currentSlide
                ? 'opacity-100 scale-100'
                : 'opacity-0 scale-105'
            }`}
          >
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
            />
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/50 to-transparent" />
          </div>
        ))}

        {/* Content Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
          <div className="flex items-end justify-between">
            <div className="max-w-xl">
              <h3 className="font-heading font-semibold text-xl md:text-2xl text-white mb-2">
                {slides[currentSlide].title}
              </h3>
              <p className="text-gray-300 text-sm md:text-base">
                {slides[currentSlide].description}
              </p>
            </div>

            {/* Controls */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="w-10 h-10 rounded-full glass flex items-center justify-center text-white hover:bg-purple/20 transition-all duration-300"
                aria-label={isPlaying ? 'Pause' : 'Play'}
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full glass flex items-center justify-center text-white hover:bg-purple/20 transition-all duration-300 opacity-0 group-hover:opacity-100 hover:opacity-100"
          style={{ opacity: 0.8 }}
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full glass flex items-center justify-center text-white hover:bg-purple/20 transition-all duration-300"
          style={{ opacity: 0.8 }}
          aria-label="Next slide"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Slide Indicators */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2 flex items-center gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentSlide
                  ? 'w-8 bg-purple'
                  : 'w-2 bg-white/30 hover:bg-white/50'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Thumbnail Navigation */}
      <div className="flex justify-center gap-3 mt-4">
        {slides.map((slide, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`relative w-20 h-14 md:w-24 md:h-16 rounded-lg overflow-hidden transition-all duration-300 ${
              index === currentSlide
                ? 'ring-2 ring-purple scale-105'
                : 'opacity-50 hover:opacity-80'
            }`}
          >
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  )
}

export default ArchitectureSlideshow
