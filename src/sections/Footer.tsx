import { Terminal, Github, Linkedin, Mail, ExternalLink, Heart } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    navigation: [
      { label: 'Home', href: '#hero' },
      { label: 'About', href: '#about' },
      { label: 'Skills', href: '#skills' },
      { label: 'Experience', href: '#experience' },
      { label: 'Projects', href: '#projects' },
      { label: 'Contact', href: '#contact' },
    ],
    resources: [
      { label: 'GitHub', href: 'https://github.com/mohammad00irfan' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/m0hammedirfan/' },
      { label: 'Website', href: 'https://mohammed00irfan.com/' },
      { label: 'Email', href: 'mailto:mohammad00irfan@gmail.com' },
    ],
  }

  const socialLinks = [
    { icon: <Github className="w-5 h-5" />, href: 'https://github.com/mohammad00irfan', label: 'GitHub' },
    { icon: <Linkedin className="w-5 h-5" />, href: 'https://www.linkedin.com/in/m0hammedirfan/', label: 'LinkedIn' },
    { icon: <Mail className="w-5 h-5" />, href: 'mailto:mohammad00irfan@gmail.com', label: 'Email' },
    { icon: <ExternalLink className="w-5 h-5" />, href: 'https://mohammed00irfan.com/', label: 'Website' },
  ]

  const scrollToSection = (href: string) => {
    if (href.startsWith('#')) {
      const element = document.querySelector(href)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  return (
    <footer className="relative bg-dark-100 border-t border-white/5">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <a href="#hero" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-lg bg-purple flex items-center justify-center">
                <Terminal className="w-6 h-6 text-white" />
              </div>
              <span className="font-heading font-semibold text-white text-xl">
                Mohammed<span className="text-purple">Irfan</span>
              </span>
            </a>
            <p className="text-gray-400 mb-6 max-w-md">
              DevOps & SRE Engineer with 6+ years of experience in cloud, automation, 
              and scalable infrastructure. Focused on reliability, performance, and efficient delivery.
            </p>
            {/* Social Links */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg glass flex items-center justify-center text-gray-400 hover:text-white hover:bg-purple/20 transition-all duration-300"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Links */}
          <div>
            <h3 className="font-heading font-semibold text-white mb-4">Navigation</h3>
            <ul className="space-y-3">
              {footerLinks.navigation.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault()
                      scrollToSection(link.href)
                    }}
                    className="text-gray-400 hover:text-purple transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Links */}
          <div>
            <h3 className="font-heading font-semibold text-white mb-4">Connect</h3>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-purple transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-gray-500 text-sm text-center sm:text-left">
              © {currentYear} Mohammed Irfan. All rights reserved.
            </div>
            <div className="flex items-center gap-2 text-gray-500 text-sm">
              <span>Built with</span>
              <Heart className="w-4 h-4 text-purple fill-purple" />
              <span>using React & Tailwind</span>
            </div>
          </div>
        </div>
      </div>

      {/* Background Decoration */}
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple/5 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2 pointer-events-none" />
    </footer>
  )
}

export default Footer
