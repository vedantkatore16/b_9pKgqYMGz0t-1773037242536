"use client"

import { useState } from "react"
import Link from "next/link"
import {
  FileText,
  MessageCircle,
  Image,
  Clock,
  Calendar,
  Filter,
  Download,
  Trash2,
  Eye,
  MoreVertical,
  ChevronLeft,
  ChevronRight,
  Zap,
  TrendingUp,
  BarChart3,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const activityData = [
  {
    id: 1,
    type: "pdf-summary",
    title: "Research Paper Summary",
    description: "Summarized 'Machine Learning in Healthcare' - 24 pages",
    icon: FileText,
    color: "from-[#4B39DA] to-[#6B5DD3]",
    credits: 10,
    timestamp: "2 hours ago",
    date: "Today",
    status: "completed",
  },
  {
    id: 2,
    type: "chat-avatar",
    title: "Study Session with AI Tutor",
    description: "30 minute conversation about quantum physics",
    icon: MessageCircle,
    color: "from-[#CC2C6B] to-[#E84D8A]",
    credits: 15,
    timestamp: "4 hours ago",
    date: "Today",
    status: "completed",
  },
  {
    id: 3,
    type: "image-gen",
    title: "Generated Project Visuals",
    description: "Created 4 images for presentation",
    icon: Image,
    color: "from-[#F59E0B] to-[#FBBF24]",
    credits: 20,
    timestamp: "Yesterday",
    date: "Yesterday",
    status: "completed",
  },
  {
    id: 4,
    type: "pdf-summary",
    title: "Lecture Notes Summary",
    description: "Summarized 'Introduction to Psychology' - 18 pages",
    icon: FileText,
    color: "from-[#4B39DA] to-[#6B5DD3]",
    credits: 10,
    timestamp: "Yesterday",
    date: "Yesterday",
    status: "completed",
  },
  {
    id: 5,
    type: "chat-avatar",
    title: "Interview Practice",
    description: "Mock interview session with HR Avatar",
    icon: MessageCircle,
    color: "from-[#CC2C6B] to-[#E84D8A]",
    credits: 15,
    timestamp: "2 days ago",
    date: "Mar 7, 2026",
    status: "completed",
  },
  {
    id: 6,
    type: "pdf-summary",
    title: "Business Report Analysis",
    description: "Analyzed Q4 financial report - 32 pages",
    icon: FileText,
    color: "from-[#4B39DA] to-[#6B5DD3]",
    credits: 10,
    timestamp: "3 days ago",
    date: "Mar 6, 2026",
    status: "completed",
  },
]

const stats = [
  {
    label: "Total Sessions",
    value: "127",
    change: "+12%",
    icon: BarChart3,
  },
  {
    label: "Credits Used",
    value: "1,450",
    change: "+8%",
    icon: Zap,
  },
  {
    label: "Time Saved",
    value: "48h",
    change: "+23%",
    icon: Clock,
  },
  {
    label: "This Week",
    value: "23",
    change: "+15%",
    icon: TrendingUp,
  },
]

const filters = ["All Activity", "PDF Summary", "Chat Avatar", "Image Gen", "Code Assistant"]

export default function ActivityPage() {
  const [activeFilter, setActiveFilter] = useState("All Activity")
  const [currentPage, setCurrentPage] = useState(1)

  const filteredActivity = activityData.filter((item) => {
    if (activeFilter === "All Activity") return true
    if (activeFilter === "PDF Summary") return item.type === "pdf-summary"
    if (activeFilter === "Chat Avatar") return item.type === "chat-avatar"
    if (activeFilter === "Image Gen") return item.type === "image-gen"
    return true
  })

  // Group by date
  const groupedActivity = filteredActivity.reduce(
    (groups, item) => {
      const date = item.date
      if (!groups[date]) {
        groups[date] = []
      }
      groups[date].push(item)
      return groups
    },
    {} as Record<string, typeof activityData>
  )

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Activity</h1>
          <p className="text-muted-foreground mt-1">
            Track your AI tool usage and history
          </p>
        </div>
        <Button variant="outline" className="bg-secondary/50 border-border text-foreground hover:bg-secondary rounded-xl">
          <Download className="w-4 h-4 mr-2" />
          Export History
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <div key={stat.label} className="glass-card rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <stat.icon className="w-5 h-5 text-[#4B39DA]" />
              <span className="text-xs text-[#10B981] font-medium">{stat.change}</span>
            </div>
            <p className="text-2xl font-bold text-foreground">{stat.value}</p>
            <p className="text-sm text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {filters.map((filter) => (
          <Button
            key={filter}
            variant={activeFilter === filter ? "default" : "outline"}
            size="sm"
            onClick={() => setActiveFilter(filter)}
            className={
              activeFilter === filter
                ? "gradient-btn text-white border-0 rounded-lg whitespace-nowrap"
                : "bg-secondary/50 border-border text-foreground hover:bg-secondary rounded-lg whitespace-nowrap"
            }
          >
            {filter}
          </Button>
        ))}
      </div>

      {/* Activity List */}
      <div className="space-y-6">
        {Object.entries(groupedActivity).map(([date, items]) => (
          <div key={date}>
            <div className="flex items-center gap-2 mb-3">
              <Calendar className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm font-medium text-muted-foreground">{date}</span>
            </div>
            <div className="space-y-3">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="glass-card rounded-xl p-4 flex items-center gap-4 group"
                >
                  {/* Icon */}
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center shrink-0`}
                  >
                    <item.icon className="w-6 h-6 text-white" />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-foreground truncate">{item.title}</h3>
                    <p className="text-sm text-muted-foreground truncate">{item.description}</p>
                  </div>

                  {/* Meta */}
                  <div className="hidden sm:flex items-center gap-4 shrink-0">
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Zap className="w-4 h-4 text-[#4B39DA]" />
                      <span>{item.credits}</span>
                    </div>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Clock className="w-4 h-4" />
                      <span>{item.timestamp}</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <button className="p-2 text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-secondary/50 opacity-0 group-hover:opacity-100">
                        <MoreVertical className="w-5 h-5" />
                      </button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="bg-popover border-border text-popover-foreground">
                      <DropdownMenuItem className="cursor-pointer hover:bg-secondary/50">
                        <Eye className="w-4 h-4 mr-2" />
                        View Details
                      </DropdownMenuItem>
                      <DropdownMenuItem className="cursor-pointer hover:bg-secondary/50">
                        <Download className="w-4 h-4 mr-2" />
                        Download
                      </DropdownMenuItem>
                      <DropdownMenuItem className="cursor-pointer hover:bg-secondary/50 text-[#CC2C6B]">
                        <Trash2 className="w-4 h-4 mr-2" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredActivity.length === 0 && (
        <div className="text-center py-12">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-secondary/50 flex items-center justify-center">
            <Clock className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-semibold text-foreground mb-2">No activity found</h3>
          <p className="text-muted-foreground mb-4">Start using AI tools to see your history here</p>
          <Button asChild className="gradient-btn text-white border-0 rounded-xl">
            <Link href="/dashboard/tools">Explore AI Tools</Link>
          </Button>
        </div>
      )}

      {/* Pagination */}
      {filteredActivity.length > 0 && (
        <div className="flex items-center justify-between pt-4">
          <p className="text-sm text-muted-foreground">
            Showing {filteredActivity.length} of {activityData.length} activities
          </p>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => p - 1)}
              className="bg-secondary/50 border-border text-foreground hover:bg-secondary rounded-lg"
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <span className="text-sm text-foreground px-3">Page {currentPage}</span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage((p) => p + 1)}
              className="bg-secondary/50 border-border text-foreground hover:bg-secondary rounded-lg"
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
