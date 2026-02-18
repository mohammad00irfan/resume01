import { useEffect, useRef, useState } from 'react'
import { Github, GitBranch, Shield, Layers } from 'lucide-react'
import ArchitectureSlideshow from '../components/ArchitectureSlideshow'

interface Project {
  title: string
  description: string
  longDescription: string
  image: string
  tags: string[]
  githubUrl: string
  icon: React.ReactNode
}

const projects: Project[] = [
  {
    title: 'Java App CI/CD Pipeline',
    description: 'Real-time CI/CD pipeline for Java applications deployed on Apache server',
    longDescription: 'A complete CI/CD solution that automates the build, test, and deployment process for Java applications. Uses Jenkins for orchestration, Terraform for infrastructure provisioning on AWS, and Maven for build management. The pipeline automatically deploys applications to Apache Tomcat servers with zero downtime.',
    image: '/project-1.jpg',
    tags: ['Jenkins', 'Terraform', 'AWS', 'Maven', 'Apache', 'Java', 'GitHub'],
    githubUrl: 'https://github.com/mohammad00irfan/DevOps-Project-01',
    icon: <GitBranch className="w-6 h-6" />,
  },
  {
    title: 'DevSecOps Pipeline',
    description: 'Complete DevSecOps pipeline with Docker, Kubernetes, and security scanning',
    longDescription: 'End-to-end DevSecOps implementation featuring Jenkins CI/CD with integrated security scanning. Includes SonarQube for code quality analysis, Trivy for container vulnerability scanning, and ArgoCD for GitOps-based deployments to EKS. Prometheus and Grafana provide comprehensive monitoring and observability.',
    image: '/project-2.jpg',
    tags: ['Jenkins', 'Docker', 'Kubernetes', 'SonarQube', 'Trivy', 'ArgoCD', 'EKS', 'Prometheus', 'Grafana'],
    githubUrl: 'https://github.com/mohammad00irfan/DevsecOps-Project',
    icon: <Shield className="w-6 h-6" />,
  },
  {
    title: 'DevOps Projects Collection',
    description: 'Comprehensive collection of DevOps projects and automation tasks',
    longDescription: 'A curated repository containing various DevOps projects covering Ansible automation, Docker containerization, Git workflows, Jenkins pipelines, Kubernetes orchestration, and Terraform infrastructure. Includes practical implementations like Nginx load balancer configuration, SSL deployment, WordPress deployments, and Linux troubleshooting guides.',
    image: '/project-3.jpg',
    tags: ['Ansible', 'Docker', 'Kubernetes', 'Terraform', 'Jenkins', 'Nginx', 'PostgreSQL', 'Linux'],
    githubUrl: 'https://github.com/mohammad00irfan/DevOps-Projects',
    icon: <Layers className="w-6 h-6" />,
  },
]

const Projects = () => {
  const [isVisible, setIsVisible] = useState(false)
  const [activeProject, setActiveProject] = useState<number | null>(null)
  const sectionRef = useRef<HTMLElement>(null)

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

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative py-24 sm:py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark via-dark-100 to-dark" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-purple/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <span className="w-2 h-2 bg-purple rounded-full" />
            <span className="text-sm text-gray-300">Featured Projects</span>
          </div>

          <h2
            className={`font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-white mb-4 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '0.1s' }}
          >
            GitHub <span className="text-gradient">Repositories</span>
          </h2>

          <p
            className={`text-gray-400 max-w-2xl mx-auto transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '0.2s' }}
          >
            Real-world DevOps projects showcasing CI/CD pipelines, infrastructure automation,
            containerization, and cloud-native solutions.
          </p>
        </div>

        {/* Architecture Slideshow */}
        <div
          className={`mb-20 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
          style={{ transitionDelay: '0.25s' }}
        >
          <div className="text-center mb-8">
            <h3 className="font-heading font-semibold text-2xl text-white mb-2">
              Architecture <span className="text-gradient">Diagrams</span>
            </h3>
            <p className="text-gray-400 text-sm">
              Visual representations of infrastructure and deployment pipelines
            </p>
          </div>
          <ArchitectureSlideshow />
        </div>

        {/* Projects Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className={`group relative transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: `${0.3 + index * 0.15}s` }}
              onMouseEnter={() => setActiveProject(index)}
              onMouseLeave={() => setActiveProject(null)}
            >
              <div
                className={`relative h-full rounded-2xl overflow-hidden glass transition-all duration-500 ${
                  activeProject === index ? 'translate-y-[-8px] shadow-glow-lg' : ''
                }`}
              >
                {/* Holographic Shimmer Effect */}
                <div
                  className={`absolute inset-0 bg-gradient-to-r from-transparent via-purple/10 to-transparent transition-opacity duration-500 ${
                    activeProject === index ? 'opacity-100 animate-shimmer' : 'opacity-0'
                  }`}
                  style={{ backgroundSize: '200% 100%' }}
                />

                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className={`w-full h-full object-cover transition-transform duration-700 ${
                      activeProject === index ? 'scale-110' : 'scale-100'
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark to-transparent" />
                  
                  {/* Icon Badge */}
                  <div className="absolute top-4 left-4 w-12 h-12 rounded-xl bg-purple/20 backdrop-blur-sm flex items-center justify-center text-purple">
                    {project.icon}
                  </div>
                </div>

                {/* Content */}
                <div className="relative p-6">
                  {/* Title */}
                  <h3 className="font-heading font-semibold text-xl text-white mb-3 group-hover:text-purple transition-colors">
                    {project.title}
                  </h3>

                  {/* Short Description */}
                  <p className="text-gray-400 text-sm mb-4">
                    {project.description}
                  </p>

                  {/* Long Description */}
                  <p className="text-gray-500 text-xs mb-4 line-clamp-3">
                    {project.longDescription}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.slice(0, 6).map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 rounded-md bg-purple/10 text-purple text-xs"
                      >
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 6 && (
                      <span className="px-2 py-1 rounded-md bg-dark-200 text-gray-400 text-xs">
                        +{project.tags.length - 6}
                      </span>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-3">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 rounded-lg bg-purple hover:bg-purple-dark text-white text-sm transition-all duration-300"
                    >
                      <Github className="w-4 h-4" />
                      View Code
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* More Projects CTA */}
        <div
          className={`text-center mt-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
          style={{ transitionDelay: '0.8s' }}
        >
          <a
            href="https://github.com/mohammad00irfan?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass hover:bg-purple/20 text-white transition-all duration-300"
          >
            <Github className="w-5 h-5" />
            View All 50+ Repositories
          </a>
        </div>
      </div>
    </section>
  )
}

export default Projects
