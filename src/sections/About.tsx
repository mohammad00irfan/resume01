import { useEffect, useRef, useState } from 'react'
import { Briefcase, TrendingUp, Award, BookOpen, GraduationCap } from 'lucide-react'

interface StatProps {
  icon: React.ReactNode
  value: string
  label: string
  delay: number
  isVisible: boolean
}

const Stat = ({ icon, value, label, delay, isVisible }: StatProps) => {
  const [count, setCount] = useState(0)
  const numericValue = parseInt(value.replace(/\D/g, ''))
  const suffix = value.replace(/[0-9]/g, '')

  useEffect(() => {
    if (!isVisible) return

    const timer = setTimeout(() => {
      const duration = 2000
      const steps = 60
      const increment = numericValue / steps
      let current = 0

      const counter = setInterval(() => {
        current += increment
        if (current >= numericValue) {
          setCount(numericValue)
          clearInterval(counter)
        } else {
          setCount(Math.floor(current))
        }
      }, duration / steps)

      return () => clearInterval(counter)
    }, delay)

    return () => clearTimeout(timer)
  }, [isVisible, numericValue, delay])

  return (
    <div
      className={`glass rounded-2xl p-6 text-center transition-all duration-700 hover:bg-white/10 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="w-12 h-12 rounded-xl bg-purple/20 flex items-center justify-center mx-auto mb-4">
        {icon}
      </div>
      <div className="font-heading font-bold text-3xl sm:text-4xl text-white mb-2">
        {count}{suffix}
      </div>
      <div className="text-gray-400 text-sm">{label}</div>
    </div>
  )
}

const About = () => {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  // Parallax effect for image
  useEffect(() => {
    const handleScroll = () => {
      if (!imageRef.current || !sectionRef.current) return
      
      const rect = sectionRef.current.getBoundingClientRect()
      const scrollProgress = -rect.top / rect.height
      const rotation = scrollProgress * 10 - 5 // -5 to 5 degrees
      
      imageRef.current.style.transform = `rotate(${rotation}deg)`
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const stats = [
    { icon: <Briefcase className="w-6 h-6 text-purple" />, value: '50+', label: 'GitHub Repositories' },
    { icon: <TrendingUp className="w-6 h-6 text-purple" />, value: '500+', label: 'Commits Made' },
    { icon: <BookOpen className="w-6 h-6 text-purple" />, value: '8+', label: 'Years Experience' },
    { icon: <Award className="w-6 h-6 text-purple" />, value: '2', label: 'Certifications' },
  ]

  const certifications = [
    { name: 'Linux Certification', url: 'https://www.credly.com/badges/8d5aaac1-b27a-4b88-97b5-f5b0c460c516' },
    { name: 'KodeKloud DevOps Certificate', url: 'https://engineer.kodekloud.com/certificate-verification/88ed110b-9c56-4454-a0a3-586de5e3467e' },
  ]

  const education = [
    {
      degree: 'Master of Information Technology',
      school: 'Charles Sturt University',
      location: 'Australia',
      icon: <GraduationCap className="w-5 h-5" />,
    },
    {
      degree: 'Bachelor of Computer Science',
      school: 'JNTU (Jawaharlal Nehru Technological University)',
      location: 'India',
      icon: <GraduationCap className="w-5 h-5" />,
    },
  ]

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-24 sm:py-32 overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-purple/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Column */}
          <div
            ref={imageRef}
            className={`relative transition-all duration-1000 ${
              isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
            }`}
          >
            <div className="relative aspect-square max-w-md mx-auto lg:mx-0">
              {/* Decorative Ring */}
              <div className="absolute inset-0 rounded-full border-2 border-purple/30 animate-pulse-glow" />
              <div className="absolute inset-4 rounded-full border border-purple/20" />
              
              {/* Profile Image */}
              <div className="absolute inset-8 rounded-full overflow-hidden">
                <img
                  src="/profile.jpg"
                  alt="Mohammed Irfan - DevOps Engineer"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Floating Badge */}
              <div className="absolute -right-4 top-1/4 glass rounded-xl px-4 py-3 animate-float">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse" />
                  <span className="text-sm text-white font-medium">Open to Work</span>
                </div>
              </div>

              {/* Experience Badge */}
              <div
                className="absolute -left-4 bottom-1/4 glass rounded-xl px-4 py-3 animate-float"
                style={{ animationDelay: '1s' }}
              >
                <div className="text-center">
                  <div className="font-heading font-bold text-2xl text-purple">8+</div>
                  <div className="text-xs text-gray-400">Years Exp.</div>
                </div>
              </div>
            </div>
          </div>

          {/* Content Column */}
          <div>
            {/* Section Label */}
            <div
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <span className="w-2 h-2 bg-purple rounded-full" />
              <span className="text-sm text-gray-300">About Me</span>
            </div>

            {/* Heading */}
            <h2
              className={`font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-white mb-6 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '0.1s' }}
            >
              Building{' '}
              <span className="text-gradient">Reliable Infrastructure</span>
              <br />
              at Scale
            </h2>

            {/* Description */}
            <div
              className={`space-y-4 text-gray-300 mb-8 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '0.2s' }}
            >
              <p>
                I'm that person who gets excited about automating things that used to take hours. 
                Been working with Linux long enough to know my way around the terminal blindfolded, 
                and I genuinely believe good CI/CD pipelines make the world a better place.
              </p>
              <p>
                With 8+ years of experience in cloud, automation, and scalable infrastructure, 
                I focus on reliability, performance, and efficient delivery. I work across major 
                clouds including AWS (my daily driver), Azure, Google Cloud, and Oracle Cloud.
              </p>
              <p>
                I'm working toward becoming that DevOps engineer who doesn't just know the tools 
                but understands when and why to use them. Specializing in smart automation that 
                solves real problems, Infrastructure as Code that teams actually enjoy maintaining, 
                and modern CI/CD practices that don't slow developers down.
              </p>
            </div>

            {/* Education */}
            <div
              className={`mb-8 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '0.25s' }}
            >
              <h3 className="text-white font-medium mb-3">Education</h3>
              <div className="space-y-3">
                {education.map((edu) => (
                  <div
                    key={edu.degree}
                    className="flex items-center gap-3 p-3 rounded-xl glass"
                  >
                    <div className="w-10 h-10 rounded-lg bg-purple/20 flex items-center justify-center text-purple">
                      {edu.icon}
                    </div>
                    <div>
                      <div className="text-white text-sm font-medium">{edu.degree}</div>
                      <div className="text-gray-400 text-xs">{edu.school} • {edu.location}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Skills Tags */}
            <div
              className={`flex flex-wrap gap-2 mb-6 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '0.3s' }}
            >
              {['AWS', 'Kubernetes', 'Docker', 'Terraform', 'Jenkins', 'GitHub Actions', 'Ansible', 'Prometheus', 'Grafana'].map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 rounded-lg glass text-sm text-gray-300 hover:bg-purple/20 hover:text-white transition-all duration-300"
                >
                  {skill}
                </span>
              ))}
            </div>

            {/* Certifications */}
            <div
              className={`transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: '0.4s' }}
            >
              <h3 className="text-white font-medium mb-3">Certifications</h3>
              <div className="flex flex-wrap gap-3">
                {certifications.map((cert) => (
                  <a
                    key={cert.name}
                    href={cert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 rounded-lg glass hover:bg-purple/20 transition-all duration-300"
                  >
                    <Award className="w-4 h-4 text-purple" />
                    <span className="text-sm text-gray-300 hover:text-white">{cert.name}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-16">
          {stats.map((stat, index) => (
            <Stat
              key={stat.label}
              icon={stat.icon}
              value={stat.value}
              label={stat.label}
              delay={400 + index * 100}
              isVisible={isVisible}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default About
