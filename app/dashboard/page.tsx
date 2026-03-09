"use client"

import Link from "next/link"
import {
  FileText,
  Headphones,
  User2,
  MessageCircle,
  Bot,
  Calendar,
  ArrowUpRight,
  TrendingUp,
  Clock,
  Zap,
} from "lucide-react"
import { Button } from "@/components/ui/button"

const aiTools = [
  {
    id: "pdf-summary",
    name: "PDF Summary",
    description: "Upload a PDF and generate summarized text instantly",
    icon: FileText,
    color: "from-[#4B39DA] to-[#6B5DD3]",
    usage: 65,
    href: "/dashboard/tools/pdf-summary",
  },
  {
    id: "pdf-to-audio",
    name: "PDF to Audio",
    description: "Convert PDF documents into listenable audio files",
    icon: Headphones,
    color: "from-[#CC2C6B] to-[#E85B8D]",
    usage: 42,
    href: "/dashboard/tools/pdf-to-audio",
  },
  {
    id: "avatar-creation",
    name: "Avatar Creation",
    description: "Create and customize unique AI avatars",
    icon: User2,
    color: "from-[#4B39DA] to-[#CC2C6B]",
    usage: 78,
    href: "/dashboard/tools/avatar-creation",
  },
  {
    id: "chat-with-avatar",
    name: "Chat with Avatar",
    description: "Chat or talk with your created AI avatars",
    icon: MessageCircle,
    color: "from-[#6B5DD3] to-[#8B7DE3]",
    usage: 89,
    href: "/dashboard/tools/chat-with-avatar",
  },
  {
    id: "ai-chatbot",
    name: "AI Chatbot",
    description: "General AI assistant for all your questions",
    icon: Bot,
    color: "from-[#CC2C6B] to-[#4B39DA]",
    usage: 95,
    href: "/dashboard/tools/ai-chatbot",
  },
  {
    id: "study-planner",
    name: "AI Study Planner",
    description: "Create personalized study schedules with AI",
    icon: Calendar,
    color: "from-[#4B39DA] to-[#6B5DD3]",
    usage: 34,
    href: "/dashboard/tools/study-planner",
  },
]

const stats = [
  { label: "Tools Used", value: "12", change: "+3 this week", icon: Zap },
  { label: "AI Interactions", value: "248", change: "+45 this week", icon: MessageCircle },
  { label: "Time Saved", value: "18h", change: "+4h this week", icon: Clock },
  { label: "Documents Processed", value: "34", change: "+8 this week", icon: FileText },
]

const recentActivity = [
  { tool: "PDF Summary", action: "Summarized research paper", time: "2 min ago" },
  { tool: "AI Chatbot", action: "Asked about quantum physics", time: "15 min ago" },
  { tool: "Avatar Creation", action: "Created new avatar", time: "1 hour ago" },
  { tool: "Study Planner", action: "Generated weekly schedule", time: "3 hours ago" },
]

export default function DashboardPage() {
  return (
    <div className="space-y-8 fade-in">
      {/* Welcome Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-white text-balance">
            Welcome back, <span className="gradient-text">John</span>
          </h1>
          <p className="text-[#9D9BB3] mt-1">
            Access your AI tools and boost your productivity
          </p>
        </div>
        <Button className="gradient-btn text-white border-0 h-11 px-6 rounded-xl w-fit">
          <TrendingUp className="w-4 h-4 mr-2" />
          View Analytics
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <div
            key={stat.label}
            className="glass-card rounded-2xl p-5 fade-in"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#4B39DA]/20 to-[#CC2C6B]/20 flex items-center justify-center">
                <stat.icon className="w-5 h-5 text-[#4B39DA]" />
              </div>
              <span className="text-xs text-green-400 font-medium">{stat.change}</span>
            </div>
            <p className="text-2xl font-bold text-white">{stat.value}</p>
            <p className="text-sm text-[#9D9BB3] mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* AI Tools Grid */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-white">AI Tools</h2>
          <Link
            href="/dashboard/tools"
            className="text-sm text-[#4B39DA] hover:text-[#CC2C6B] font-medium flex items-center gap-1 transition-colors"
          >
            View All
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {aiTools.map((tool, index) => (
            <Link
              key={tool.id}
              href={tool.href}
              className="glass-card rounded-2xl p-6 fade-in group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Icon */}
              <div
                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${tool.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
              >
                <tool.icon className="w-6 h-6 text-white" />
              </div>

              {/* Content */}
              <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-[#CFCBFF] transition-colors">
                {tool.name}
              </h3>
              <p className="text-sm text-[#9D9BB3] mb-4 line-clamp-2">{tool.description}</p>

              {/* Usage Progress */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#CFCBFF]">Usage</span>
                  <span className="text-white font-medium">{tool.usage}%</span>
                </div>
                <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className={`h-full bg-gradient-to-r ${tool.color} rounded-full progress-animate`}
                    style={{ width: `${tool.usage}%` }}
                  />
                </div>
              </div>

              {/* Launch Button */}
              <div className="mt-4 flex items-center justify-between">
                <span className="text-xs text-[#9D9BB3]">Click to launch</span>
                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center group-hover:bg-gradient-to-r group-hover:from-[#4B39DA] group-hover:to-[#CC2C6B] transition-all">
                  <ArrowUpRight className="w-4 h-4 text-[#9D9BB3] group-hover:text-white transition-colors" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Activity List */}
        <div className="lg:col-span-2 glass-card rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Recent Activity</h2>
          <div className="space-y-4">
            {recentActivity.map((activity, index) => (
              <div
                key={index}
                className="flex items-center gap-4 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors fade-in"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="w-10 h-10 rounded-xl gradient-btn flex items-center justify-center flex-shrink-0">
                  <Zap className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-white truncate">{activity.action}</p>
                  <p className="text-sm text-[#9D9BB3]">{activity.tool}</p>
                </div>
                <span className="text-xs text-[#9D9BB3] flex-shrink-0">{activity.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Tips */}
        <div className="glass-card rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Quick Tips</h2>
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-gradient-to-r from-[#4B39DA]/20 to-[#CC2C6B]/10 border border-[#4B39DA]/20">
              <h3 className="font-medium text-white mb-1">Pro Tip</h3>
              <p className="text-sm text-[#CFCBFF]">
                Use PDF Summary with Study Planner to create efficient learning schedules.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-white/5">
              <h3 className="font-medium text-white mb-1">Did you know?</h3>
              <p className="text-sm text-[#9D9BB3]">
                You can chat with multiple avatars simultaneously for different perspectives.
              </p>
            </div>
            <Button
              variant="outline"
              className="w-full border-white/10 bg-white/5 text-white hover:bg-white/10 rounded-xl"
            >
              <Bot className="w-4 h-4 mr-2" />
              Ask EduBot
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
