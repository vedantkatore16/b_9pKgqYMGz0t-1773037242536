"use client"

import { useState } from "react"
import Link from "next/link"
import {
  FileText,
  MessageCircle,
  Mic,
  Image,
  Code,
  Brain,
  Video,
  Languages,
  Search,
  Star,
  Clock,
  Zap,
  ArrowRight,
  Sparkles,
} from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

const tools = [
  {
    id: "pdf-summary",
    name: "PDF Summary",
    description: "Upload PDFs and get instant AI-powered summaries with key insights",
    icon: FileText,
    color: "from-[#4B39DA] to-[#6B5DD3]",
    href: "/dashboard/tools/pdf-summary",
    credits: 10,
    popular: true,
  },
  {
    id: "chat-avatar",
    name: "Chat with Avatar",
    description: "Talk to AI avatars with realistic voices and expressions",
    icon: MessageCircle,
    color: "from-[#CC2C6B] to-[#E84D8A]",
    href: "/dashboard/tools/chat-with-avatar",
    credits: 15,
    popular: true,
  },
  {
    id: "voice-notes",
    name: "Voice Notes",
    description: "Convert your voice recordings into organized text notes",
    icon: Mic,
    color: "from-[#10B981] to-[#34D399]",
    href: "/dashboard/tools/voice-notes",
    credits: 5,
    popular: false,
  },
  {
    id: "image-gen",
    name: "Image Generator",
    description: "Create stunning images from text descriptions using AI",
    icon: Image,
    color: "from-[#F59E0B] to-[#FBBF24]",
    href: "/dashboard/tools/image-generator",
    credits: 20,
    popular: true,
  },
  {
    id: "code-assistant",
    name: "Code Assistant",
    description: "Get help with coding, debugging, and code explanations",
    icon: Code,
    color: "from-[#3B82F6] to-[#60A5FA]",
    href: "/dashboard/tools/code-assistant",
    credits: 8,
    popular: false,
  },
  {
    id: "study-helper",
    name: "Study Helper",
    description: "Create flashcards, quizzes, and study guides automatically",
    icon: Brain,
    color: "from-[#8B5CF6] to-[#A78BFA]",
    href: "/dashboard/tools/study-helper",
    credits: 12,
    popular: false,
  },
  {
    id: "video-summary",
    name: "Video Summary",
    description: "Get summaries and transcripts from YouTube videos",
    icon: Video,
    color: "from-[#EF4444] to-[#F87171]",
    href: "/dashboard/tools/video-summary",
    credits: 15,
    popular: false,
  },
  {
    id: "translator",
    name: "AI Translator",
    description: "Translate text between 100+ languages with context awareness",
    icon: Languages,
    color: "from-[#14B8A6] to-[#2DD4BF]",
    href: "/dashboard/tools/translator",
    credits: 3,
    popular: false,
  },
]

const categories = ["All Tools", "Popular", "Documents", "Media", "Learning"]

export default function ToolsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [activeCategory, setActiveCategory] = useState("All Tools")

  const filteredTools = tools.filter((tool) => {
    const matchesSearch =
      tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tool.description.toLowerCase().includes(searchQuery.toLowerCase())
    
    if (activeCategory === "All Tools") return matchesSearch
    if (activeCategory === "Popular") return matchesSearch && tool.popular
    if (activeCategory === "Documents") return matchesSearch && ["pdf-summary", "voice-notes"].includes(tool.id)
    if (activeCategory === "Media") return matchesSearch && ["image-gen", "video-summary", "chat-avatar"].includes(tool.id)
    if (activeCategory === "Learning") return matchesSearch && ["study-helper", "code-assistant", "translator"].includes(tool.id)
    return matchesSearch
  })

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">AI Tools</h1>
          <p className="text-muted-foreground mt-1">
            Explore our collection of powerful AI-powered tools
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-secondary/50">
            <Zap className="w-4 h-4 text-[#4B39DA]" />
            <span className="text-sm font-medium text-foreground">850 credits</span>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search tools..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-secondary/50 border-border text-foreground placeholder:text-muted-foreground rounded-xl"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 sm:pb-0">
          {categories.map((category) => (
            <Button
              key={category}
              variant={activeCategory === category ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveCategory(category)}
              className={
                activeCategory === category
                  ? "gradient-btn text-white border-0 rounded-lg whitespace-nowrap"
                  : "bg-secondary/50 border-border text-foreground hover:bg-secondary rounded-lg whitespace-nowrap"
              }
            >
              {category}
            </Button>
          ))}
        </div>
      </div>

      {/* Tools Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredTools.map((tool, index) => (
          <Link
            key={tool.id}
            href={tool.href}
            className="group glass-card rounded-2xl p-5 block"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            {/* Tool Icon */}
            <div
              className={`w-12 h-12 rounded-xl bg-gradient-to-br ${tool.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
            >
              <tool.icon className="w-6 h-6 text-white" />
            </div>

            {/* Tool Info */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-foreground group-hover:text-[#4B39DA] transition-colors">
                  {tool.name}
                </h3>
                {tool.popular && (
                  <span className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#CC2C6B]/20 text-[#CC2C6B] text-xs">
                    <Star className="w-3 h-3" />
                    Popular
                  </span>
                )}
              </div>
              <p className="text-sm text-muted-foreground line-clamp-2">
                {tool.description}
              </p>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <Zap className="w-4 h-4 text-[#4B39DA]" />
                <span>{tool.credits} credits</span>
              </div>
              <div className="flex items-center gap-1 text-sm text-[#4B39DA] group-hover:gap-2 transition-all">
                <span>Open</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Empty State */}
      {filteredTools.length === 0 && (
        <div className="text-center py-12">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-secondary/50 flex items-center justify-center">
            <Search className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-semibold text-foreground mb-2">No tools found</h3>
          <p className="text-muted-foreground">Try adjusting your search or filter</p>
        </div>
      )}

      {/* Featured Section */}
      <div className="glass-card rounded-2xl p-6 mt-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-xl gradient-btn flex items-center justify-center">
              <Sparkles className="w-7 h-7 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground">Need more credits?</h3>
              <p className="text-muted-foreground">
                Upgrade to Pro for unlimited access to all AI tools
              </p>
            </div>
          </div>
          <Button className="gradient-btn text-white border-0 rounded-xl px-6">
            Upgrade to Pro
          </Button>
        </div>
      </div>
    </div>
  )
}
