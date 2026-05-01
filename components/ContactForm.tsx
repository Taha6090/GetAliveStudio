'use client'

import { useState } from 'react'
import { 
  Mail, 
  MessageCircle, 
  Clock, 
  Send, 
  Phone, 
  Building, 
  User, 
  FileText, 
  CheckCircle, 
  Sparkles,
  Globe,
  Shield,
  Zap,
  ArrowRight,
  ExternalLink,
  Loader2
} from 'lucide-react'
import { socialLinks } from '@/lib/constants'

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    budget: '',
    timeline: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [focusedField, setFocusedField] = useState<string | null>(null)

  const validateForm = () => {
    const newErrors: Record<string, string> = {}
    
    if (!formData.name.trim()) newErrors.name = 'Name is required'
    if (!formData.email.trim()) newErrors.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Please enter a valid email'
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required for contact'
    if (!formData.message.trim()) newErrors.message = 'Please tell us about your project'
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) return
    
    setIsSubmitting(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 1500))
      console.log('Form submitted:', formData)
      setSubmitted(true)
      setFormData({ name: '', email: '', phone: '', company: '', budget: '', timeline: '', message: '' })
      setTimeout(() => setSubmitted(false), 5000)
    } catch (error) {
      setErrors({ submit: 'Failed to send. Please try WhatsApp or Telegram.' })
    } finally {
      setIsSubmitting(false)
    }
  }

  const quickMessages = [
    "I have a project idea to discuss",
    "Need help with an existing product",
    "Looking for a development quote",
    "Interested in long-term partnership",
  ]

  const contactMethods = [
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: socialLinks.whatsapp,
      color: "green",
      bgClass: "bg-green-500/10",
      hoverClass: "hover:bg-green-500",
      textClass: "text-green-600",
      description: "Fastest response",
    },
    {
      icon: Send,
      label: "Telegram",
      value: socialLinks.telegram,
      color: "blue",
      bgClass: "bg-blue-500/10",
      hoverClass: "hover:bg-blue-500",
      textClass: "text-blue-600",
      description: "Global reach",
    },
    {
      icon: Mail,
      label: "Email",
      value: `mailto:${socialLinks.email}`,
      color: "purple",
      bgClass: "bg-purple-500/10",
      hoverClass: "hover:bg-purple-500",
      textClass: "text-purple-600",
      description: "Detailed inquiries",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-6">
          <Sparkles className="w-4 h-4 text-accent" />
          <span className="text-sm font-medium text-accent">Let's Create Together</span>
        </div>
        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
          Start Your{' '}
          <span className="bg-gradient-to-r from-accent to-accent/70 bg-clip-text text-transparent">
            Digital Journey
          </span>
        </h2>
        <p className="text-xl text-foreground/60 max-w-2xl mx-auto">
          Share your vision with us. We'll transform it into reality with our global expertise.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* LEFT COLUMN - Contact Info & Trust Signals */}
          <div className="lg:col-span-5 space-y-6">
            {/* Quick Response Badge */}
            <div className="relative group">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-accent/30 to-accent/10 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-500" />
              <div className="relative p-6 rounded-2xl bg-gradient-to-br from-card to-card/80 border border-border/50 backdrop-blur-sm">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-accent/10">
                      <Zap className="w-5 h-5 text-accent" />
                    </div>
                    <span className="font-semibold text-foreground">Quick Response</span>
                  </div>
                  <div className="flex items-center gap-1 text-accent">
                    <Clock className="w-4 h-4" />
                    <span className="text-sm font-medium">&lt; 24h</span>
                  </div>
                </div>
                <p className="text-foreground/60 text-sm">
                  We respond within 24 hours, often faster. For urgent matters, use WhatsApp or Telegram.
                </p>
              </div>
            </div>

            {/* Contact Methods */}
            <div className="space-y-3">
              {contactMethods.map((method) => (
                <a
                  key={method.label}
                  href={method.value}
                  target={method.label !== "Email" ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="group block p-4 rounded-2xl bg-card border border-border/50 hover:border-accent/30 transition-all duration-300 hover:shadow-lg"
                >
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-xl ${method.bgClass} group-hover:scale-110 transition-transform duration-300`}>
                      <method.icon className={`w-5 h-5 ${method.textClass} group-hover:text-white transition-colors`} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h3 className="font-semibold text-foreground">{method.label}</h3>
                        <ExternalLink className="w-4 h-4 text-foreground/30 group-hover:text-accent transition-colors" />
                      </div>
                      <p className="text-sm text-foreground/50">{method.description}</p>
                    </div>
                  </div>
                </a>
              ))}
            </div>

            {/* Trust Indicators */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { icon: Globe, label: "Global Team", desc: "Working worldwide" },
                { icon: Shield, label: "Secure", desc: "Your data is safe" },
                { icon: CheckCircle, label: "Quality", desc: "Premium delivery" },
                { icon: Zap, label: "Fast", desc: "Agile development" },
              ].map((item) => (
                <div key={item.label} className="p-3 rounded-xl bg-muted/30 border border-border/30 text-center group hover:border-accent/30 transition-all duration-300">
                  <item.icon className="w-5 h-5 text-accent mx-auto mb-2 group-hover:scale-110 transition-transform" />
                  <p className="text-xs font-medium text-foreground">{item.label}</p>
                  <p className="text-xs text-foreground/40">{item.desc}</p>
                </div>
              ))}
            </div>

            {/* Language Support Note */}
            <div className="p-5 rounded-2xl bg-gradient-to-r from-accent/5 to-transparent border border-accent/10">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-xl bg-accent/10 shrink-0">
                  <Globe className="w-4 h-4 text-accent" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground text-sm mb-1">🌍 Language Support</h4>
                  <p className="text-xs text-foreground/60 leading-relaxed">
                    We welcome clients from all markets. Write in your preferred language — 
                    we'll make it work with our global team.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN - Contact Form */}
          <div className="lg:col-span-7">
            <div className="relative">
              {/* Decorative gradient orb */}
              <div className="absolute -top-20 -right-20 w-64 h-64 bg-accent/20 rounded-full blur-3xl opacity-20" />
              
              <form onSubmit={handleSubmit} className="relative space-y-5">
                {/* Success Message */}
                {submitted && (
                  <div className="p-4 rounded-xl bg-green-500/10 border border-green-500/20 animate-in slide-in-from-top-2">
                    <div className="flex items-center gap-2 text-green-600">
                      <CheckCircle className="w-5 h-5" />
                      <span className="text-sm font-medium">Message sent! We'll reply within 24 hours.</span>
                    </div>
                  </div>
                )}

                {/* Error Message */}
                {errors.submit && (
                  <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20">
                    <p className="text-sm text-red-600">{errors.submit}</p>
                  </div>
                )}

                {/* Form Fields Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Name */}
                  <div className="relative">
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Full Name <span className="text-accent">*</span>
                    </label>
                    <div className={`relative transition-all duration-300 ${focusedField === 'name' ? 'scale-[1.02]' : ''}`}>
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/40" />
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        onFocus={() => setFocusedField('name')}
                        onBlur={() => setFocusedField(null)}
                        className={`w-full pl-10 pr-4 py-3 rounded-xl border ${
                          errors.name ? 'border-red-500' : 'border-border/60'
                        } bg-card/50 backdrop-blur-sm focus:bg-card transition-all duration-300 outline-none focus:ring-2 focus:ring-accent/50`}
                        placeholder="John Doe"
                      />
                    </div>
                    {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                  </div>

                  {/* Email */}
                  <div className="relative">
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Email <span className="text-accent">*</span>
                    </label>
                    <div className={`transition-all duration-300 ${focusedField === 'email' ? 'scale-[1.02]' : ''}`}>
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/40" />
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        onFocus={() => setFocusedField('email')}
                        onBlur={() => setFocusedField(null)}
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-border/60 bg-card/50 backdrop-blur-sm focus:bg-card transition-all duration-300 outline-none focus:ring-2 focus:ring-accent/50"
                        placeholder="john@example.com"
                      />
                    </div>
                    {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Phone <span className="text-accent">*</span>
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/40" />
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-border/60 bg-card/50 backdrop-blur-sm focus:bg-card transition-all duration-300 outline-none focus:ring-2 focus:ring-accent/50"
                        placeholder="+1 (555) 000-0000"
                      />
                    </div>
                    {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
                  </div>

                  {/* Company */}
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Company
                    </label>
                    <div className="relative">
                      <Building className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/40" />
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-border/60 bg-card/50 backdrop-blur-sm focus:bg-card transition-all duration-300 outline-none focus:ring-2 focus:ring-accent/50"
                        placeholder="Your Company"
                      />
                    </div>
                  </div>
                </div>

                {/* Budget & Timeline Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Budget Range
                    </label>
                    <select
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-border/60 bg-card/50 backdrop-blur-sm focus:bg-card transition-all duration-300 outline-none focus:ring-2 focus:ring-accent/50 cursor-pointer"
                    >
                      <option value="">Select budget (optional)</option>
                      <option value="under-10k">Under $10,000</option>
                      <option value="10k-25k">$10,000 - $25,000</option>
                      <option value="25k-50k">$25,000 - $50,000</option>
                      <option value="50k-100k">$50,000 - $100,000</option>
                      <option value="100k-plus">$100,000+</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Timeline
                    </label>
                    <select
                      name="timeline"
                      value={formData.timeline}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-border/60 bg-card/50 backdrop-blur-sm focus:bg-card transition-all duration-300 outline-none focus:ring-2 focus:ring-accent/50 cursor-pointer"
                    >
                      <option value="">Select timeline (optional)</option>
                      <option value="asap">ASAP / Within a month</option>
                      <option value="1-3months">1-3 months</option>
                      <option value="3-6months">3-6 months</option>
                      <option value="planning">Still planning</option>
                    </select>
                  </div>
                </div>

                {/* Quick Templates */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Quick Templates
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {quickMessages.map((msg, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setFormData(prev => ({ ...prev, message: msg }))}
                        className="px-3 py-1.5 text-xs rounded-full border border-border/60 bg-muted/30 hover:bg-accent/10 hover:border-accent/30 transition-all duration-300 hover:scale-105"
                      >
                        {msg}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Project Details <span className="text-accent">*</span>
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    className="w-full px-4 py-3 rounded-xl border border-border/60 bg-card/50 backdrop-blur-sm focus:bg-card transition-all duration-300 outline-none focus:ring-2 focus:ring-accent/50 resize-none"
                    placeholder="Tell us about your project, goals, and requirements. Simple English is perfect!"
                  />
                  {errors.message && <p className="text-xs text-red-500 mt-1">{errors.message}</p>}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group relative w-full py-4 rounded-xl bg-gradient-to-r from-accent to-accent/80 text-accent-foreground font-semibold overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-accent/25 disabled:opacity-50"
                >
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-accent/0 via-white/20 to-accent/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
                </button>

                {/* Security Note */}
                <p className="text-center text-xs text-foreground/40 flex items-center justify-center gap-1">
                  <Shield className="w-3 h-3" />
                  Your information is secure. No spam, ever.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}