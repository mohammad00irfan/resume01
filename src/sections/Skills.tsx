import { useEffect, useRef, useState } from 'react'

interface Skill {
  name: string
  category: string
  level: number
}

const skills: Skill[] = [
  // Core Foundations
  { name: 'Linux', category: 'Core', level: 95 },
  { name: 'Git', category: 'Core', level: 92 },
  { name: 'Python', category: 'Core', level: 88 },
  { name: 'Bash', category: 'Core', level: 90 },
  
  // Cloud Platforms
  { name: 'AWS', category: 'Cloud', level: 92 },
  { name: 'Azure', category: 'Cloud', level: 78 },
  { name: 'Google Cloud', category: 'Cloud', level: 75 },
  { name: 'Oracle Cloud', category: 'Cloud', level: 70 },
  
  // Containers & Orchestration
  { name: 'Docker', category: 'Containers', level: 92 },
  { name: 'Kubernetes', category: 'Containers', level: 88 },
  { name: 'Helm', category: 'Containers', level: 82 },
  { name: 'ArgoCD', category: 'Containers', level: 85 },
  
  // CI/CD
  { name: 'Jenkins', category: 'CI/CD', level: 90 },
  { name: 'GitHub Actions', category: 'CI/CD', level: 88 },
  { name: 'GitLab CI', category: 'CI/CD', level: 80 },
  
  // IaC
  { name: 'Terraform', category: 'IaC', level: 90 },
  { name: 'Ansible', category: 'IaC', level: 85 },
  { name: 'CloudFormation', category: 'IaC', level: 75 },
  
  // Observability & Security
  { name: 'Prometheus', category: 'Monitoring', level: 88 },
  { name: 'Grafana', category: 'Monitoring', level: 90 },
  { name: 'SonarQube', category: 'Security', level: 85 },
  { name: 'Trivy', category: 'Security', level: 82 },
  { name: 'ELK Stack', category: 'Monitoring', level: 78 },
  
  // Web Servers & Databases
  { name: 'Nginx', category: 'Web', level: 88 },
  { name: 'Apache', category: 'Web', level: 85 },
  { name: 'PostgreSQL', category: 'Database', level: 80 },
  { name: 'MySQL', category: 'Database', level: 82 },
  { name: 'MongoDB', category: 'Database', level: 75 },
  { name: 'Redis', category: 'Database', level: 78 },
  
  // Build Tools
  { name: 'Maven', category: 'Build', level: 85 },
  { name: 'Gradle', category: 'Build', level: 78 },
]

const categories = ['All', 'Core', 'Cloud', 'Containers', 'CI/CD', 'IaC', 'Monitoring', 'Security']

const Skills = () => {
  const [isVisible, setIsVisible] = useState(false)
  const [activeCategory, setActiveCategory] = useState('All')
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null)
  const sectionRef = useRef<HTMLElement>(null)
  const cloudRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  // Auto-rotation for skill cloud
  useEffect(() => {
    if (!cloudRef.current || !isVisible) return

    let rotation = 0
    let animationId: number
    let isPaused = false

    const animate = () => {
      if (!isPaused) {
        rotation += 0.05
        if (cloudRef.current) {
          cloudRef.current.style.transform = `rotateY(${rotation}deg) rotateX(-10deg)`
        }
      }
      animationId = requestAnimationFrame(animate)
    }

    animate()

    const handleMouseEnter = () => { isPaused = true }
    const handleMouseLeave = () => { isPaused = false }

    cloudRef.current.addEventListener('mouseenter', handleMouseEnter)
    cloudRef.current.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      cancelAnimationFrame(animationId)
      if (cloudRef.current) {
        cloudRef.current.removeEventListener('mouseenter', handleMouseEnter)
        cloudRef.current.removeEventListener('mouseleave', handleMouseLeave)
      }
    }
  }, [isVisible])

  const filteredSkills = activeCategory === 'All' 
    ? skills 
    : skills.filter(s => s.category === activeCategory)

  // Position skills in a spherical pattern
  const getSkillPosition = (index: number, total: number) => {
    const phi = Math.acos(-1 + (2 * index) / total)
    const theta = Math.sqrt(total * Math.PI) * phi
    
    const radius = 280
    const x = radius * Math.cos(theta) * Math.sin(phi)
    const y = radius * Math.sin(theta) * Math.sin(phi)
    const z = radius * Math.cos(phi)
    
    return { x, y, z }
  }

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative py-24 sm:py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark via-dark-100 to-dark" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <span className="w-2 h-2 bg-purple rounded-full" />
            <span className="text-sm text-gray-300">Technical Skills</span>
          </div>

          <h2
            className={`font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-white mb-4 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '0.1s' }}
          >
            Tools & <span className="text-gradient">Technologies</span>
          </h2>

          <p
            className={`text-gray-400 max-w-2xl mx-auto transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '0.2s' }}
          >
            A comprehensive stack of technologies I've mastered over 6 years of building
            and maintaining production infrastructure across AWS, Azure, GCP, and Oracle Cloud.
          </p>
        </div>

        {/* Category Filter */}
        <div
          className={`flex flex-wrap justify-center gap-2 mb-12 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
          style={{ transitionDelay: '0.3s' }}
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-purple text-white glow-purple-sm'
                  : 'glass text-gray-400 hover:text-white hover:bg-white/10'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Skills Display - Two Views */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* 3D Cloud View (Desktop) */}
          <div
            className={`hidden lg:block relative h-[600px] transition-all duration-1000 ${
              isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
            }`}
            style={{ transitionDelay: '0.4s', perspective: '1200px' }}
          >
            <div
              ref={cloudRef}
              className="absolute inset-0 flex items-center justify-center"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Center Core */}
              <div className="absolute w-24 h-24 rounded-full bg-purple/20 flex items-center justify-center glow-purple">
                <span className="font-heading font-bold text-white text-sm">DEVOPS</span>
              </div>

              {/* Skill Spheres */}
              {filteredSkills.slice(0, 20).map((skill, index) => {
                const pos = getSkillPosition(index, Math.min(filteredSkills.length, 20))
                const isHovered = hoveredSkill === skill.name
                
                return (
                  <div
                    key={skill.name}
                    className="absolute px-4 py-2 rounded-full glass cursor-pointer transition-all duration-300"
                    style={{
                      transform: `translate3d(${pos.x}px, ${pos.y}px, ${pos.z}px) ${isHovered ? 'scale(1.3)' : 'scale(1)'}`,
                      opacity: (pos.z + 280) / 560 * 0.7 + 0.3,
                      zIndex: Math.floor(pos.z + 300),
                    }}
                    onMouseEnter={() => setHoveredSkill(skill.name)}
                    onMouseLeave={() => setHoveredSkill(null)}
                  >
                    <span className={`text-sm ${isHovered ? 'text-purple font-medium' : 'text-gray-300'}`}>
                      {skill.name}
                    </span>
                    {isHovered && (
                      <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap">
                        <span className="text-xs text-gray-400">{skill.level}%</span>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>

          {/* Skills Grid View */}
          <div
            className={`transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
            }`}
            style={{ transitionDelay: '0.5s' }}
          >
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {filteredSkills.map((skill, index) => (
                <div
                  key={skill.name}
                  className="group relative p-4 rounded-xl glass hover:bg-purple/10 transition-all duration-300"
                  style={{
                    animationDelay: `${index * 50}ms`,
                  }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-white group-hover:text-purple transition-colors">
                      {skill.name}
                    </span>
                    <span className="text-xs text-gray-500">{skill.level}%</span>
                  </div>
                  <div className="h-1.5 bg-dark-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-purple to-purple-light rounded-full transition-all duration-1000"
                      style={{
                        width: isVisible ? `${skill.level}%` : '0%',
                        transitionDelay: `${0.6 + index * 0.05}s`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Cloud Platforms */}
        <div
          className={`mt-20 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
          style={{ transitionDelay: '0.7s' }}
        >
          <h3 className="font-heading font-semibold text-xl text-white text-center mb-8">
            Cloud Platforms
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              { name: 'AWS', desc: 'Daily driver for cloud-native work' },
              { name: 'Azure', desc: 'Enterprise solutions' },
              { name: 'Google Cloud', desc: 'Data-heavy & K8s projects' },
              { name: 'Oracle Cloud', desc: 'Expanding expertise' },
            ].map((cloud) => (
              <div
                key={cloud.name}
                className="flex flex-col items-center p-5 rounded-xl glass hover:bg-purple/10 transition-all duration-300 min-w-[160px]"
              >
                <div className="w-10 h-10 rounded-lg bg-purple/20 flex items-center justify-center mb-2">
                  <span className="text-purple font-bold text-sm">☁</span>
                </div>
                <span className="text-white font-medium">{cloud.name}</span>
                <span className="text-xs text-gray-500 text-center mt-1">{cloud.desc}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills
