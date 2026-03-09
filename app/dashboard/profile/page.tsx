"use client"

import { useState } from "react"
import { useTheme } from "next-themes"
import {
  User,
  Mail,
  Edit3,
  Zap,
  MessageCircle,
  Clock,
  FileText,
  Crown,
  Check,
  Moon,
  Sun,
  Bell,
  Volume2,
  Bot,
  CreditCard,
  ChevronRight,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"

const userStats = [
  { label: "Tools Used", value: "12", icon: Zap, color: "from-[#4B39DA] to-[#6B5DD3]" },
  { label: "AI Interactions", value: "248", icon: MessageCircle, color: "from-[#CC2C6B] to-[#E85B8D]" },
  { label: "Time Saved", value: "18h", icon: Clock, color: "from-[#4B39DA] to-[#CC2C6B]" },
  { label: "Documents", value: "34", icon: FileText, color: "from-[#6B5DD3] to-[#8B7DE3]" },
]

const recentActivity = [
  { tool: "PDF Summary", action: "Summarized research paper", time: "2 min ago", icon: FileText },
  { tool: "AI Chatbot", action: "Asked about quantum physics", time: "15 min ago", icon: Bot },
  { tool: "Avatar Chat", action: "Conversation with Luna", time: "1 hour ago", icon: MessageCircle },
  { tool: "Study Planner", action: "Generated weekly schedule", time: "3 hours ago", icon: Clock },
  { tool: "PDF to Audio", action: "Converted textbook chapter", time: "Yesterday", icon: Volume2 },
]

const subscriptionPlans = [
  { name: "Free", price: "$0", features: ["100 AI credits/month", "3 AI tools", "Basic support"] },
  {
    name: "Pro",
    price: "$19",
    features: ["1000 AI credits/month", "All AI tools", "Priority support", "Custom avatars"],
    current: true,
  },
  {
    name: "Enterprise",
    price: "$49",
    features: ["Unlimited credits", "All tools + API", "24/7 support", "Team collaboration"],
  },
]

export default function ProfilePage() {
  const { theme, setTheme } = useTheme()
  const [notifications, setNotifications] = useState(true)
  const [soundEffects, setSoundEffects] = useState(true)
  const [aiVoice, setAiVoice] = useState("neutral")
  const [showAskBot, setShowAskBot] = useState(false)
  const [botQuestion, setBotQuestion] = useState("")

  return (
    <div className="max-w-6xl mx-auto space-y-8 fade-in">
      {/* Profile Header */}
      <div className="glass-card rounded-2xl p-6 lg:p-8">
        <div className="flex flex-col lg:flex-row lg:items-center gap-6">
          {/* Avatar */}
          <div className="relative">
            <div className="w-24 h-24 rounded-2xl gradient-btn flex items-center justify-center">
              <span className="text-3xl font-bold text-white">JD</span>
            </div>
            <button className="absolute -bottom-2 -right-2 w-8 h-8 rounded-lg bg-[#4B39DA] flex items-center justify-center hover:bg-[#6B5DD3] transition-colors">
              <Edit3 className="w-4 h-4 text-white" />
            </button>
          </div>

          {/* Info */}
          <div className="flex-1">
            <div className="flex flex-col lg:flex-row lg:items-center gap-2 lg:gap-4 mb-2">
              <h1 className="text-2xl font-bold text-white">John Doe</h1>
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-gradient-to-r from-[#4B39DA]/20 to-[#CC2C6B]/20 text-[#CFCBFF] text-sm w-fit">
                <Crown className="w-4 h-4 text-[#CC2C6B]" />
                Pro Member
              </span>
            </div>
            <div className="flex items-center gap-2 text-[#9D9BB3]">
              <Mail className="w-4 h-4" />
              <span>john.doe@example.com</span>
            </div>
          </div>

          {/* Edit Button */}
          <Button
            variant="outline"
            className="border-white/20 bg-white/5 text-white hover:bg-white/10 rounded-xl w-fit"
          >
            <Edit3 className="w-4 h-4 mr-2" />
            Edit Profile
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {userStats.map((stat, index) => (
          <div
            key={stat.label}
            className="glass-card rounded-2xl p-5 fade-in"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div
              className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-3`}
            >
              <stat.icon className="w-6 h-6 text-white" />
            </div>
            <p className="text-2xl font-bold text-white">{stat.value}</p>
            <p className="text-sm text-[#9D9BB3] mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <div className="lg:col-span-2 glass-card rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Recent Activity</h2>
          <div className="space-y-3">
            {recentActivity.map((activity, index) => (
              <div
                key={index}
                className="flex items-center gap-4 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors fade-in"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="w-10 h-10 rounded-xl gradient-btn flex items-center justify-center flex-shrink-0">
                  <activity.icon className="w-5 h-5 text-white" />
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

        {/* Preferences */}
        <div className="glass-card rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Preferences</h2>
          <div className="space-y-4">
            {/* Dark Mode */}
            <div className="flex items-center justify-between p-3 rounded-xl bg-secondary/50">
              <div className="flex items-center gap-3">
                {theme === "dark" ? (
                  <Moon className="w-5 h-5 text-[#4B39DA]" />
                ) : (
                  <Sun className="w-5 h-5 text-[#CC2C6B]" />
                )}
                <span className="text-foreground">Dark Mode</span>
              </div>
              <Switch 
                checked={theme === "dark"} 
                onCheckedChange={(checked) => setTheme(checked ? "dark" : "light")} 
              />
            </div>

            {/* Notifications */}
            <div className="flex items-center justify-between p-3 rounded-xl bg-secondary/50">
              <div className="flex items-center gap-3">
                <Bell className="w-5 h-5 text-[#4B39DA]" />
                <span className="text-foreground">Notifications</span>
              </div>
              <Switch checked={notifications} onCheckedChange={setNotifications} />
            </div>

            {/* Sound Effects */}
            <div className="flex items-center justify-between p-3 rounded-xl bg-secondary/50">
              <div className="flex items-center gap-3">
                <Volume2 className="w-5 h-5 text-[#4B39DA]" />
                <span className="text-foreground">Sound Effects</span>
              </div>
              <Switch checked={soundEffects} onCheckedChange={setSoundEffects} />
            </div>

            {/* AI Voice */}
            <div className="p-3 rounded-xl bg-secondary/50">
              <div className="flex items-center gap-3 mb-3">
                <Bot className="w-5 h-5 text-[#4B39DA]" />
                <span className="text-foreground">AI Voice</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {["neutral", "friendly", "professional"].map((voice) => (
                  <button
                    key={voice}
                    onClick={() => setAiVoice(voice)}
                    className={`px-3 py-2 rounded-lg text-sm capitalize transition-all ${
                      aiVoice === voice
                        ? "gradient-btn text-white"
                        : "bg-white/10 text-[#9D9BB3] hover:bg-white/15"
                    }`}
                  >
                    {voice}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Subscription Section */}
      <div className="glass-card rounded-2xl p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-semibold text-white">Subscription</h2>
            <p className="text-sm text-[#9D9BB3]">Manage your plan and billing</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm text-[#9D9BB3]">Credits remaining</p>
              <p className="text-xl font-bold text-white">
                850 <span className="text-[#9D9BB3] text-sm font-normal">/ 1000</span>
              </p>
            </div>
            <div className="h-12 w-px bg-white/10" />
            <Button
              variant="outline"
              className="border-white/20 bg-white/5 text-white hover:bg-white/10 rounded-xl"
            >
              <CreditCard className="w-4 h-4 mr-2" />
              Billing
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {subscriptionPlans.map((plan, index) => (
            <div
              key={plan.name}
              className={`rounded-xl p-5 transition-all fade-in ${
                plan.current
                  ? "bg-gradient-to-br from-[#4B39DA]/30 to-[#CC2C6B]/20 border-2 border-[#4B39DA]"
                  : "bg-white/5 border border-white/10 hover:border-white/20"
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-white">{plan.name}</h3>
                {plan.current && (
                  <span className="px-2 py-1 rounded-full bg-[#4B39DA]/30 text-[#CFCBFF] text-xs">
                    Current
                  </span>
                )}
              </div>
              <p className="text-2xl font-bold text-white mb-4">
                {plan.price}
                <span className="text-sm font-normal text-[#9D9BB3]">/month</span>
              </p>
              <ul className="space-y-2 mb-4">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm text-[#CFCBFF]">
                    <Check className="w-4 h-4 text-green-400 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
              {!plan.current && (
                <Button
                  className={`w-full rounded-xl ${
                    plan.name === "Enterprise"
                      ? "gradient-btn text-white border-0"
                      : "bg-white/10 text-white hover:bg-white/15 border-0"
                  }`}
                >
                  {plan.name === "Free" ? "Downgrade" : "Upgrade"}
                </Button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Ask EduBot */}
      <div className="glass-card rounded-2xl p-6">
        <button
          onClick={() => setShowAskBot(!showAskBot)}
          className="w-full flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl gradient-btn flex items-center justify-center">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <div className="text-left">
              <h3 className="font-semibold text-white">Ask EduBot</h3>
              <p className="text-sm text-[#9D9BB3]">Get help with your account or AI tools</p>
            </div>
          </div>
          <ChevronRight
            className={`w-5 h-5 text-[#9D9BB3] transition-transform ${showAskBot ? "rotate-90" : ""}`}
          />
        </button>

        {showAskBot && (
          <div className="mt-4 pt-4 border-t border-white/10 fade-in">
            <div className="flex gap-3">
              <input
                type="text"
                placeholder="Ask me anything..."
                value={botQuestion}
                onChange={(e) => setBotQuestion(e.target.value)}
                className="flex-1 h-12 px-4 bg-white/5 border border-white/10 text-white placeholder:text-[#9D9BB3] rounded-xl focus:border-[#4B39DA] focus:outline-none focus:ring-1 focus:ring-[#4B39DA]"
              />
              <Button className="h-12 px-6 gradient-btn text-white border-0 rounded-xl">
                Ask
              </Button>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {["How to use PDF Summary?", "Upgrade my plan", "Reset password"].map((suggestion) => (
                <button
                  key={suggestion}
                  onClick={() => setBotQuestion(suggestion)}
                  className="px-3 py-1.5 rounded-lg bg-white/5 text-sm text-[#CFCBFF] hover:bg-white/10 transition-colors"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
