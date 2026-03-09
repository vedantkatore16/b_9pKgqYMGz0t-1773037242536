"use client"

import Link from "next/link"
import {
  Sparkles,
  FileText,
  Headphones,
  User2,
  MessageCircle,
  Bot,
  Calendar,
  ArrowRight,
  CheckCircle2,
  Star,
  Zap,
  Shield,
  Globe,
} from "lucide-react"
import { Button } from "@/components/ui/button"

const features = [
  {
    icon: FileText,
    name: "PDF Summary",
    description: "Instantly summarize lengthy documents with AI-powered analysis",
  },
  {
    icon: Headphones,
    name: "PDF to Audio",
    description: "Convert your documents into engaging audio content",
  },
  {
    icon: User2,
    name: "Avatar Creation",
    description: "Create unique AI avatars with custom personalities",
  },
  {
    icon: MessageCircle,
    name: "Chat with Avatar",
    description: "Have intelligent conversations with your AI companions",
  },
  {
    icon: Bot,
    name: "AI Chatbot",
    description: "Get instant answers to any question",
  },
  {
    icon: Calendar,
    name: "Study Planner",
    description: "AI-powered scheduling for optimal learning",
  },
]

const stats = [
  { value: "50K+", label: "Active Users" },
  { value: "1M+", label: "Documents Processed" },
  { value: "99.9%", label: "Uptime" },
  { value: "4.9/5", label: "User Rating" },
]

const testimonials = [
  {
    name: "Sarah M.",
    role: "Graduate Student",
    content:
      "EduAI has transformed how I study. The PDF summary feature saves me hours every week!",
    rating: 5,
  },
  {
    name: "James K.",
    role: "Content Creator",
    content:
      "The AI avatars are incredibly realistic. My audience loves the interactive content I create.",
    rating: 5,
  },
  {
    name: "Dr. Emily R.",
    role: "Research Professor",
    content:
      "An indispensable tool for processing research papers. The accuracy is impressive.",
    rating: 5,
  },
]

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0D0B1D]">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl gradient-btn flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">EduAI</span>
            </Link>

            <div className="hidden md:flex items-center gap-8">
              <Link href="#features" className="text-[#9D9BB3] hover:text-white transition-colors">
                Features
              </Link>
              <Link href="#pricing" className="text-[#9D9BB3] hover:text-white transition-colors">
                Pricing
              </Link>
              <Link href="#testimonials" className="text-[#9D9BB3] hover:text-white transition-colors">
                Reviews
              </Link>
            </div>

            <div className="flex items-center gap-3">
              <Link href="/login">
                <Button
                  variant="ghost"
                  className="text-[#CFCBFF] hover:text-white hover:bg-white/10 rounded-xl"
                >
                  Sign In
                </Button>
              </Link>
              <Link href="/register">
                <Button className="gradient-btn text-white border-0 rounded-xl">Get Started</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 overflow-hidden">
        {/* Background decorations */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#4B39DA]/20 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#CC2C6B]/20 rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6 fade-in">
            <Zap className="w-4 h-4 text-[#CC2C6B]" />
            <span className="text-sm text-[#CFCBFF]">Powered by Advanced AI</span>
          </div>

          <h1
            className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 fade-in text-balance"
            style={{ animationDelay: "0.1s" }}
          >
            Your AI-Powered
            <br />
            <span className="gradient-text">Learning Toolkit</span>
          </h1>

          <p
            className="text-lg md:text-xl text-[#9D9BB3] max-w-2xl mx-auto mb-8 fade-in text-pretty"
            style={{ animationDelay: "0.2s" }}
          >
            Transform the way you learn, create, and work with our comprehensive suite of AI tools
            designed for students, professionals, and creators.
          </p>

          <div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 fade-in"
            style={{ animationDelay: "0.3s" }}
          >
            <Link href="/register">
              <Button className="h-12 px-8 gradient-btn text-white border-0 rounded-xl text-lg">
                Start Free Trial
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button
                variant="outline"
                className="h-12 px-8 border-white/20 bg-white/5 text-white hover:bg-white/10 rounded-xl text-lg"
              >
                View Demo
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <div
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 fade-in"
            style={{ animationDelay: "0.4s" }}
          >
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl md:text-4xl font-bold gradient-text">{stat.value}</p>
                <p className="text-[#9D9BB3] mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Powerful AI Tools at Your Fingertips
            </h2>
            <p className="text-[#9D9BB3] max-w-2xl mx-auto">
              Access a comprehensive suite of AI-powered tools designed to enhance your learning and
              productivity
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div
                key={feature.name}
                className="glass-card rounded-2xl p-6 fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-14 h-14 rounded-xl gradient-btn flex items-center justify-center mb-4">
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{feature.name}</h3>
                <p className="text-[#9D9BB3]">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Why Choose <span className="gradient-text">EduAI</span>?
              </h2>
              <div className="space-y-6">
                {[
                  {
                    icon: Shield,
                    title: "Enterprise-Grade Security",
                    description: "Your data is protected with end-to-end encryption",
                  },
                  {
                    icon: Zap,
                    title: "Lightning Fast",
                    description: "Get results in seconds with our optimized AI models",
                  },
                  {
                    icon: Globe,
                    title: "Access Anywhere",
                    description: "Use EduAI on any device, anytime, anywhere",
                  },
                ].map((benefit) => (
                  <div key={benefit.title} className="flex gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#4B39DA]/20 to-[#CC2C6B]/20 flex items-center justify-center flex-shrink-0">
                      <benefit.icon className="w-6 h-6 text-[#4B39DA]" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-1">{benefit.title}</h3>
                      <p className="text-[#9D9BB3]">{benefit.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-card rounded-2xl p-8">
              <div className="space-y-4">
                {[
                  "Unlimited AI interactions",
                  "Advanced document processing",
                  "Custom AI avatar creation",
                  "Priority customer support",
                  "Regular feature updates",
                  "Team collaboration tools",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0" />
                    <span className="text-[#CFCBFF]">{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-white/10">
                <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-4xl font-bold text-white">$19</span>
                  <span className="text-[#9D9BB3]">/month</span>
                </div>
                <Link href="/register">
                  <Button className="w-full h-12 gradient-btn text-white border-0 rounded-xl">
                    Get Started Now
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Loved by Thousands
            </h2>
            <p className="text-[#9D9BB3]">See what our users have to say about EduAI</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.name}
                className="glass-card rounded-2xl p-6 fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-[#CC2C6B] fill-[#CC2C6B]" />
                  ))}
                </div>
                <p className="text-[#CFCBFF] mb-4">&quot;{testimonial.content}&quot;</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full gradient-btn flex items-center justify-center">
                    <span className="text-sm font-bold text-white">
                      {testimonial.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-white">{testimonial.name}</p>
                    <p className="text-sm text-[#9D9BB3]">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="glass-card rounded-3xl p-8 md:p-12 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-[#4B39DA]/20 to-[#CC2C6B]/20" />
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Ready to Transform Your Learning?
              </h2>
              <p className="text-[#9D9BB3] max-w-xl mx-auto mb-8">
                Join thousands of students, professionals, and creators who are already using EduAI
                to boost their productivity.
              </p>
              <Link href="/register">
                <Button className="h-12 px-8 gradient-btn text-white border-0 rounded-xl text-lg">
                  Start Your Free Trial
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg gradient-btn flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-bold text-white">EduAI</span>
            </div>
            <div className="flex items-center gap-6 text-[#9D9BB3]">
              <Link href="/privacy" className="hover:text-white transition-colors">
                Privacy
              </Link>
              <Link href="/terms" className="hover:text-white transition-colors">
                Terms
              </Link>
              <Link href="/contact" className="hover:text-white transition-colors">
                Contact
              </Link>
            </div>
            <p className="text-[#9D9BB3]">© 2026 EduAI. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
