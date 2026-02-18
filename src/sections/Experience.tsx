import { useEffect, useRef, useState } from 'react'
import { Briefcase, Calendar, MapPin, ChevronRight, ExternalLink } from 'lucide-react'

interface ExperienceItem {
  title: string
  company: string
  location: string
  period: string
  description: string
  achievements: string[]
  technologies: string[]
}

const experiences: ExperienceItem[] = [
  {
    title: 'DevOps Engineer',
    company: 'Nayagara Technologies Limited',
    location: 'India',
    period: 'Sep 2022 - 2025',
    description: 'Leading cloud infrastructure initiatives and CI/CD pipeline development for enterprise applications. Implementing Infrastructure as Code and establishing monitoring and observability practices.',
    achievements: [
      'Designed and implemented CI/CD pipelines reducing deployment time by 70%',
      'Migrated on-premise infrastructure to AWS cloud saving 40% in operational costs',
      'Built Kubernetes clusters handling production workloads with 99.9% uptime',
      'Implemented GitOps workflow with ArgoCD for automated deployments',
    ],
    technologies: ['AWS', 'Kubernetes', 'Terraform', 'Jenkins', 'ArgoCD', 'Prometheus'],
  },
  {
    title: 'Site Reliability Engineer',
    company: 'Smallcase',
    location: 'India',
    period: '2020 - 2022',
    description: 'Managed cloud infrastructure and implemented monitoring solutions for fintech platform. Automated routine tasks and improved system reliability through proactive monitoring and alerting.',
    achievements: [
      'Established comprehensive monitoring with Prometheus and Grafana',
      'Automated infrastructure provisioning using Terraform and Ansible',
      'Reduced MTTR by 50% through improved observability practices',
      'Implemented containerization strategy with Docker and Kubernetes',
    ],
    technologies: ['Docker', 'Kubernetes', 'Terraform', 'Ansible', 'Grafana', 'AWS'],
  },
  {
    title: 'System Administrator',
    company: 'Synergy Packaging Pty Ltd',
    location: 'Australia',
    period: '2017 - 2020',
    description: 'Managed Linux server infrastructure, implemented configuration management, and established backup and disaster recovery procedures for manufacturing systems.',
    achievements: [
      'Administered 100+ Linux servers across multiple data centers',
      'Implemented configuration management with Ansible',
      'Established centralized logging with ELK stack',
      'Created disaster recovery procedures with 4-hour RTO',
    ],
    technologies: ['Linux', 'Ansible', 'Bash', 'Nginx', 'PostgreSQL', 'VMware'],
  },
]

const Experience = () => {
  const [isVisible, setIsVisible] = useState(false)
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const sectionRef = useRef<HTMLElement>(null)
  const lineRef = useRef<HTMLDivElement>(null)
  const [lineProgress, setLineProgress] = useState(0)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  // Line draw animation on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return

      const rect = sectionRef.current.getBoundingClientRect()
      const windowHeight = window.innerHeight
      const sectionTop = rect.top
      const sectionHeight = rect.height

      // Calculate progress based on how much of the section is visible
      const progress = Math.max(0, Math.min(1, 
        (windowHeight - sectionTop) / (windowHeight + sectionHeight * 0.5)
      ))
      
      setLineProgress(progress)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative py-24 sm:py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-dark" />
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-purple/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <span className="w-2 h-2 bg-purple rounded-full" />
            <span className="text-sm text-gray-300">Work Experience</span>
          </div>

          <h2
            className={`font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-white mb-4 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '0.1s' }}
          >
            Professional <span className="text-gradient">Journey</span>
          </h2>

          <p
            className={`text-gray-400 max-w-2xl mx-auto transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '0.2s' }}
          >
            8+ years of building, scaling, and optimizing infrastructure across
            India and Australia in enterprise and startup environments.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-dark-200 md:-translate-x-1/2">
            <div
              ref={lineRef}
              className="absolute top-0 left-0 w-full bg-gradient-to-b from-purple to-purple-light transition-all duration-300"
              style={{ height: `${lineProgress * 100}%` }}
            />
          </div>

          {/* Experience Items */}
          <div className="space-y-12">
            {experiences.map((exp, index) => {
              const isLeft = index % 2 === 0
              const isActive = activeIndex === index

              return (
                <div
                  key={index}
                  className={`relative transition-all duration-700 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                  }`}
                  style={{ transitionDelay: `${0.3 + index * 0.15}s` }}
                >
                  {/* Timeline Node */}
                  <div
                    className={`absolute left-4 md:left-1/2 w-4 h-4 rounded-full border-2 border-purple bg-dark transform -translate-x-1/2 z-10 transition-all duration-300 ${
                      isActive ? 'scale-150 bg-purple glow-purple-sm' : ''
                    }`}
                    style={{ top: '24px' }}
                  >
                    {isActive && (
                      <div className="absolute inset-0 rounded-full bg-purple animate-ping" />
                    )}
                  </div>

                  {/* Content Card */}
                  <div
                    className={`ml-12 md:ml-0 md:w-5/12 ${
                      isLeft ? 'md:mr-auto md:pr-12' : 'md:ml-auto md:pl-12'
                    }`}
                    onMouseEnter={() => setActiveIndex(index)}
                    onMouseLeave={() => setActiveIndex(null)}
                  >
                    <div
                      className={`group p-6 rounded-2xl glass hover:bg-white/10 transition-all duration-500 cursor-pointer ${
                        isActive ? 'translate-z-20 shadow-glow' : ''
                      }`}
                    >
                      {/* Header */}
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="font-heading font-semibold text-xl text-white group-hover:text-purple transition-colors">
                            {exp.title}
                          </h3>
                          <div className="flex items-center gap-2 text-gray-400 mt-1">
                            <Briefcase className="w-4 h-4" />
                            <span className="text-sm">{exp.company}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-purple/20 text-purple text-xs">
                          <Calendar className="w-3 h-3" />
                          {exp.period}
                        </div>
                      </div>

                      {/* Location */}
                      <div className="flex items-center gap-2 text-gray-500 text-sm mb-4">
                        <MapPin className="w-4 h-4" />
                        {exp.location}
                      </div>

                      {/* Description */}
                      <p className="text-gray-300 text-sm mb-4">{exp.description}</p>

                      {/* Achievements */}
                      <div className="space-y-2 mb-4">
                        {exp.achievements.map((achievement, i) => (
                          <div
                            key={i}
                            className="flex items-start gap-2 text-sm text-gray-400"
                          >
                            <ChevronRight className="w-4 h-4 text-purple flex-shrink-0 mt-0.5" />
                            <span>{achievement}</span>
                          </div>
                        ))}
                      </div>

                      {/* Technologies */}
                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1 rounded-full bg-purple/10 text-purple text-xs"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* View GitHub CTA */}
        <div
          className={`text-center mt-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
          style={{ transitionDelay: '0.8s' }}
        >
          <a
            href="https://github.com/mohammad00irfan"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass hover:bg-purple/20 text-white transition-all duration-300"
          >
            <ExternalLink className="w-5 h-5" />
            View My GitHub Profile
          </a>
        </div>
      </div>
    </section>
  )
}

export default Experience
