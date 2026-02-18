import { useEffect, useRef, useState } from 'react'
import { Send, Mail, MapPin, CheckCircle, Loader2, Linkedin, Github, ExternalLink } from 'lucide-react'

const Contact = () => {
  const [isVisible, setIsVisible] = useState(false)
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [focusedField, setFocusedField] = useState<string | null>(null)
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 2000))

    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const contactInfo = [
    {
      icon: <Mail className="w-5 h-5" />,
      label: 'Email',
      value: 'mohammad00irfan@gmail.com',
      href: 'mailto:mohammad00irfan@gmail.com',
    },
    {
      icon: <Linkedin className="w-5 h-5" />,
      label: 'LinkedIn',
      value: 'm0hammedirfan',
      href: 'https://www.linkedin.com/in/m0hammedirfan/',
    },
    {
      icon: <Github className="w-5 h-5" />,
      label: 'GitHub',
      value: 'mohammad00irfan',
      href: 'https://github.com/mohammad00irfan',
    },
    {
      icon: <ExternalLink className="w-5 h-5" />,
      label: 'Website',
      value: 'mohammed00irfan.com',
      href: 'https://mohammed00irfan.com/',
    },
    {
      icon: <MapPin className="w-5 h-5" />,
      label: 'Location',
      value: 'Toronto, ON (Remote)',
      href: '#',
    },
  ]

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-24 sm:py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-dark" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(42,42,42,0.3)_1px,transparent_1px),linear-gradient(90deg,rgba(42,42,42,0.3)_1px,transparent_1px)] bg-[size:20px_20px] opacity-30" />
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
            <span className="text-sm text-gray-300">Get In Touch</span>
          </div>

          <h2
            className={`font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-white mb-4 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '0.1s' }}
          >
            <span className="text-gradient">ping me</span>
            <span className="terminal-cursor" />
          </h2>

          <p
            className={`text-gray-400 max-w-2xl mx-auto transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '0.2s' }}
          >
            Have a project in mind or looking for a DevOps engineer?
            Let's discuss how I can help streamline your infrastructure.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact Info */}
          <div
            className={`lg:col-span-2 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
            }`}
            style={{ transitionDelay: '0.3s' }}
          >
            <div className="space-y-4">
              {contactInfo.map((info, index) => (
                <a
                  key={info.label}
                  href={info.href}
                  target={info.href.startsWith('http') ? '_blank' : undefined}
                  rel={info.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="group flex items-center gap-4 p-4 rounded-xl glass hover:bg-white/10 transition-all duration-300"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="w-12 h-12 rounded-xl bg-purple/20 flex items-center justify-center text-purple group-hover:bg-purple group-hover:text-white transition-all duration-300">
                    {info.icon}
                  </div>
                  <div>
                    <div className="text-sm text-gray-500">{info.label}</div>
                    <div className="text-white group-hover:text-purple transition-colors">
                      {info.value}
                    </div>
                  </div>
                </a>
              ))}
            </div>

            {/* Availability Status */}
            <div className="mt-8 p-6 rounded-xl glass">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse" />
                <span className="text-white font-medium">Available for new opportunities</span>
              </div>
              <p className="text-gray-400 text-sm">
                Currently accepting new opportunities and consulting engagements.
                Open to remote positions and freelance projects.
              </p>
            </div>
          </div>

          {/* Contact Form - Terminal Style */}
          <div
            className={`lg:col-span-3 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
            }`}
            style={{ transitionDelay: '0.4s' }}
          >
            <div className="relative rounded-2xl overflow-hidden bg-dark-100 border border-dark-200">
              {/* Terminal Header */}
              <div className="flex items-center gap-2 px-4 py-3 bg-dark-200 border-b border-dark-200">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <div className="ml-4 text-sm text-gray-500 font-mono">contact.sh</div>
              </div>

              {/* Terminal Body */}
              <div className="p-6 font-mono">
                {isSubmitted ? (
                  <div className="text-center py-8">
                    <CheckCircle className="w-16 h-16 text-green-400 mx-auto mb-4" />
                    <div className="text-green-400 text-lg mb-2">Message sent successfully!</div>
                    <div className="text-gray-500 text-sm">
                      $ echo "Thank you for reaching out. I'll get back to you soon!"
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Name Field */}
                    <div>
                      <div className="flex items-center gap-2 text-gray-500 mb-2">
                        <span className="text-purple">$</span>
                        <span>name</span>
                        <span>=</span>
                      </div>
                      <input
                        type="text"
                        name="name"
                        value={formState.name}
                        onChange={handleChange}
                        onFocus={() => setFocusedField('name')}
                        onBlur={() => setFocusedField(null)}
                        placeholder="'Your Name'"
                        required
                        className={`w-full bg-dark border-2 rounded-lg px-4 py-3 text-white placeholder-gray-600 outline-none transition-all duration-300 ${
                          focusedField === 'name'
                            ? 'border-purple glow-purple-sm'
                            : 'border-dark-200'
                        }`}
                      />
                    </div>

                    {/* Email Field */}
                    <div>
                      <div className="flex items-center gap-2 text-gray-500 mb-2">
                        <span className="text-purple">$</span>
                        <span>email</span>
                        <span>=</span>
                      </div>
                      <input
                        type="email"
                        name="email"
                        value={formState.email}
                        onChange={handleChange}
                        onFocus={() => setFocusedField('email')}
                        onBlur={() => setFocusedField(null)}
                        placeholder="'your@email.com'"
                        required
                        className={`w-full bg-dark border-2 rounded-lg px-4 py-3 text-white placeholder-gray-600 outline-none transition-all duration-300 ${
                          focusedField === 'email'
                            ? 'border-purple glow-purple-sm'
                            : 'border-dark-200'
                        }`}
                      />
                    </div>

                    {/* Message Field */}
                    <div>
                      <div className="flex items-center gap-2 text-gray-500 mb-2">
                        <span className="text-purple">$</span>
                        <span>message</span>
                        <span>=</span>
                      </div>
                      <textarea
                        name="message"
                        value={formState.message}
                        onChange={handleChange}
                        onFocus={() => setFocusedField('message')}
                        onBlur={() => setFocusedField(null)}
                        placeholder="'Your message here...'"
                        required
                        rows={4}
                        className={`w-full bg-dark border-2 rounded-lg px-4 py-3 text-white placeholder-gray-600 outline-none transition-all duration-300 resize-none ${
                          focusedField === 'message'
                            ? 'border-purple glow-purple-sm'
                            : 'border-dark-200'
                        }`}
                      />
                    </div>

                    {/* Submit Button */}
                    <div className="flex items-center gap-2">
                      <span className="text-purple">$</span>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="flex items-center gap-2 px-6 py-3 bg-purple hover:bg-purple-dark disabled:bg-purple/50 text-white rounded-lg transition-all duration-300 hover:glow-purple-sm"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="w-5 h-5 animate-spin" />
                            <span>sending...</span>
                          </>
                        ) : (
                          <>
                            <Send className="w-5 h-5" />
                            <span>send_message()</span>
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
