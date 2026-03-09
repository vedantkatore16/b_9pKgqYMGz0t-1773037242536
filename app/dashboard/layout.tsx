"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  Wrench,
  Activity,
  User,
  Settings,
  Search,
  Bell,
  Plus,
  Menu,
  X,
  Sparkles,
  ChevronRight,
  LogOut,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const sidebarItems = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "AI Tools", href: "/dashboard/tools", icon: Wrench },
  { name: "Activity", href: "/dashboard/activity", icon: Activity },
  { name: "Profile", href: "/dashboard/profile", icon: User },
  { name: "Settings", href: "/dashboard/settings", icon: Settings },
]

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const pathname = usePathname()

  return (
    <div className="min-h-screen bg-background flex transition-colors duration-300">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-64 glass transform transition-transform duration-300 ease-in-out ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="flex flex-col h-full p-4">
          {/* Logo */}
          <div className="flex items-center justify-between mb-8 px-2">
            <Link href="/dashboard" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl gradient-btn flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-foreground">EduAI</span>
            </Link>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden text-[#9D9BB3] hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-1">
            {sidebarItems.map((item) => {
              const isActive = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href))
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
                    isActive
                      ? "bg-gradient-to-r from-[#4B39DA]/30 to-[#CC2C6B]/20 text-foreground border-l-2 border-[#4B39DA]"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                  }`}
                >
                  <item.icon className={`w-5 h-5 ${isActive ? "text-[#4B39DA]" : "group-hover:text-[#4B39DA]"}`} />
                  <span className="font-medium">{item.name}</span>
                  {isActive && <ChevronRight className="w-4 h-4 ml-auto text-[#4B39DA]" />}
                </Link>
              )
            })}
          </nav>

          {/* User Credits */}
          <div className="mt-auto">
            <div className="glass-card rounded-xl p-4 mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-[#CFCBFF]">AI Credits</span>
                <span className="text-sm font-semibold text-foreground">850 / 1000</span>
              </div>
              <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#4B39DA] to-[#CC2C6B] rounded-full progress-animate"
                  style={{ width: "85%" }}
                />
              </div>
              <Link
                href="/dashboard/upgrade"
                className="block text-center text-sm text-[#4B39DA] hover:text-[#CC2C6B] mt-3 font-medium transition-colors"
              >
                Upgrade Plan
              </Link>
            </div>

            {/* Logout */}
            <Link
              href="/login"
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-all"
            >
              <LogOut className="w-5 h-5" />
              <span className="font-medium">Logout</span>
            </Link>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Top Navigation */}
        <header className="sticky top-0 z-30 glass border-b border-border">
          <div className="flex items-center justify-between h-16 px-4 lg:px-6">
            {/* Mobile Menu Button */}
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <Menu className="w-6 h-6" />
            </button>

            {/* Search */}
            <div className="flex-1 max-w-xl mx-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#9D9BB3]" />
                <Input
                  type="text"
                  placeholder="Search AI tools..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full h-10 pl-10 bg-secondary/50 border-border text-foreground placeholder:text-muted-foreground rounded-xl focus:border-[#4B39DA] focus:ring-[#4B39DA]"
                />
              </div>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-3">
              {/* Quick Action */}
              <Button className="hidden sm:flex gradient-btn text-white border-0 h-9 px-4 rounded-xl">
                <Plus className="w-4 h-4 mr-1" />
                New Project
              </Button>

              {/* Notifications */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="relative p-2 text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-secondary/50">
                    <Bell className="w-5 h-5" />
                    <span className="absolute top-1 right-1 w-2 h-2 bg-[#CC2C6B] rounded-full" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-80 bg-popover border-border text-popover-foreground">
                  <div className="p-3 border-b border-border">
                    <h3 className="font-semibold">Notifications</h3>
                  </div>
                  <div className="p-2">
                    <DropdownMenuItem className="p-3 rounded-lg hover:bg-secondary/50 cursor-pointer">
                      <div>
                        <p className="font-medium">PDF Summary Complete</p>
                        <p className="text-sm text-muted-foreground">Your document has been processed</p>
                      </div>
                    </DropdownMenuItem>
                    <DropdownMenuItem className="p-3 rounded-lg hover:bg-secondary/50 cursor-pointer">
                      <div>
                        <p className="font-medium">New Avatar Created</p>
                        <p className="text-sm text-muted-foreground">Your AI avatar is ready</p>
                      </div>
                    </DropdownMenuItem>
                  </div>
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Profile */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="flex items-center gap-2 p-1 rounded-xl hover:bg-secondary/50 transition-colors">
                    <div className="w-8 h-8 rounded-lg gradient-btn flex items-center justify-center">
                      <span className="text-sm font-semibold text-white">JD</span>
                    </div>
                    <span className="hidden sm:block text-sm font-medium text-foreground">John Doe</span>
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56 bg-popover border-border text-popover-foreground">
                  <div className="p-3 border-b border-border">
                    <p className="font-semibold">John Doe</p>
                    <p className="text-sm text-muted-foreground">john@example.com</p>
                  </div>
                  <DropdownMenuItem asChild>
                    <Link href="/dashboard/profile" className="cursor-pointer hover:bg-secondary/50">
                      <User className="w-4 h-4 mr-2" />
                      Profile
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/dashboard/settings" className="cursor-pointer hover:bg-secondary/50">
                      <Settings className="w-4 h-4 mr-2" />
                      Settings
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator className="bg-border" />
                  <DropdownMenuItem asChild>
                    <Link href="/login" className="cursor-pointer hover:bg-secondary/50 text-[#CC2C6B]">
                      <LogOut className="w-4 h-4 mr-2" />
                      Logout
                    </Link>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 lg:p-6 overflow-auto">{children}</main>
      </div>
    </div>
  )
}
