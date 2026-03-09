"use client"

import { useState } from "react"
import { useTheme } from "next-themes"
import {
  User,
  Mail,
  Lock,
  Bell,
  Moon,
  Sun,
  Globe,
  CreditCard,
  Shield,
  Trash2,
  Download,
  Key,
  Smartphone,
  Eye,
  EyeOff,
  Check,
  AlertTriangle,
  ChevronRight,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"

const settingsSections = [
  { id: "account", label: "Account", icon: User },
  { id: "security", label: "Security", icon: Shield },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "appearance", label: "Appearance", icon: Moon },
  { id: "billing", label: "Billing", icon: CreditCard },
  { id: "privacy", label: "Privacy", icon: Lock },
]

export default function SettingsPage() {
  const { theme, setTheme } = useTheme()
  const [activeSection, setActiveSection] = useState("account")
  const [showPassword, setShowPassword] = useState(false)
  const [emailNotifications, setEmailNotifications] = useState(true)
  const [pushNotifications, setPushNotifications] = useState(true)
  const [weeklyDigest, setWeeklyDigest] = useState(false)
  const [marketingEmails, setMarketingEmails] = useState(false)
  const [twoFactor, setTwoFactor] = useState(false)
  const [sessionAlerts, setSessionAlerts] = useState(true)
  const [language, setLanguage] = useState("en")

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground">Settings</h1>
        <p className="text-muted-foreground mt-1">
          Manage your account settings and preferences
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Settings Navigation */}
        <div className="lg:w-64 shrink-0">
          <nav className="glass-card rounded-xl p-2 space-y-1">
            {settingsSections.map((section) => (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                  activeSection === section.id
                    ? "bg-gradient-to-r from-[#4B39DA]/30 to-[#CC2C6B]/20 text-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                }`}
              >
                <section.icon
                  className={`w-5 h-5 ${
                    activeSection === section.id ? "text-[#4B39DA]" : ""
                  }`}
                />
                <span className="font-medium">{section.label}</span>
                {activeSection === section.id && (
                  <ChevronRight className="w-4 h-4 ml-auto text-[#4B39DA]" />
                )}
              </button>
            ))}
          </nav>
        </div>

        {/* Settings Content */}
        <div className="flex-1">
          {/* Account Settings */}
          {activeSection === "account" && (
            <div className="space-y-6">
              <div className="glass-card rounded-xl p-6">
                <h2 className="text-lg font-semibold text-foreground mb-4">Profile Information</h2>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-20 h-20 rounded-xl gradient-btn flex items-center justify-center">
                      <span className="text-2xl font-bold text-white">JD</span>
                    </div>
                    <div>
                      <Button variant="outline" size="sm" className="bg-secondary/50 border-border text-foreground hover:bg-secondary rounded-lg">
                        Change Avatar
                      </Button>
                      <p className="text-sm text-muted-foreground mt-1">JPG, PNG or GIF. Max 2MB</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-foreground">First Name</Label>
                      <Input
                        defaultValue="John"
                        className="bg-secondary/50 border-border text-foreground rounded-lg"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-foreground">Last Name</Label>
                      <Input
                        defaultValue="Doe"
                        className="bg-secondary/50 border-border text-foreground rounded-lg"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-foreground">Email Address</Label>
                    <Input
                      type="email"
                      defaultValue="john@example.com"
                      className="bg-secondary/50 border-border text-foreground rounded-lg"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-foreground">Bio</Label>
                    <textarea
                      defaultValue="Student at MIT, passionate about AI and machine learning."
                      rows={3}
                      className="w-full px-3 py-2 bg-secondary/50 border border-border text-foreground rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-[#4B39DA]"
                    />
                  </div>
                </div>
                <div className="mt-6 flex justify-end">
                  <Button className="gradient-btn text-white border-0 rounded-xl">
                    Save Changes
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* Security Settings */}
          {activeSection === "security" && (
            <div className="space-y-6">
              <div className="glass-card rounded-xl p-6">
                <h2 className="text-lg font-semibold text-foreground mb-4">Change Password</h2>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label className="text-foreground">Current Password</Label>
                    <div className="relative">
                      <Input
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter current password"
                        className="bg-secondary/50 border-border text-foreground rounded-lg pr-10"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                      >
                        {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-foreground">New Password</Label>
                    <Input
                      type="password"
                      placeholder="Enter new password"
                      className="bg-secondary/50 border-border text-foreground rounded-lg"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-foreground">Confirm New Password</Label>
                    <Input
                      type="password"
                      placeholder="Confirm new password"
                      className="bg-secondary/50 border-border text-foreground rounded-lg"
                    />
                  </div>
                </div>
                <div className="mt-6 flex justify-end">
                  <Button className="gradient-btn text-white border-0 rounded-xl">
                    Update Password
                  </Button>
                </div>
              </div>

              <div className="glass-card rounded-xl p-6">
                <h2 className="text-lg font-semibold text-foreground mb-4">Two-Factor Authentication</h2>
                <div className="flex items-center justify-between p-4 rounded-lg bg-secondary/50">
                  <div className="flex items-center gap-3">
                    <Smartphone className="w-5 h-5 text-[#4B39DA]" />
                    <div>
                      <p className="font-medium text-foreground">Authenticator App</p>
                      <p className="text-sm text-muted-foreground">
                        {twoFactor ? "Enabled" : "Add an extra layer of security"}
                      </p>
                    </div>
                  </div>
                  <Switch checked={twoFactor} onCheckedChange={setTwoFactor} />
                </div>
                <div className="flex items-center justify-between p-4 rounded-lg bg-secondary/50 mt-3">
                  <div className="flex items-center gap-3">
                    <Key className="w-5 h-5 text-[#4B39DA]" />
                    <div>
                      <p className="font-medium text-foreground">Login Alerts</p>
                      <p className="text-sm text-muted-foreground">Get notified of new logins</p>
                    </div>
                  </div>
                  <Switch checked={sessionAlerts} onCheckedChange={setSessionAlerts} />
                </div>
              </div>
            </div>
          )}

          {/* Notifications Settings */}
          {activeSection === "notifications" && (
            <div className="space-y-6">
              <div className="glass-card rounded-xl p-6">
                <h2 className="text-lg font-semibold text-foreground mb-4">Email Notifications</h2>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-4 rounded-lg bg-secondary/50">
                    <div className="flex items-center gap-3">
                      <Mail className="w-5 h-5 text-[#4B39DA]" />
                      <div>
                        <p className="font-medium text-foreground">Email Notifications</p>
                        <p className="text-sm text-muted-foreground">Receive updates via email</p>
                      </div>
                    </div>
                    <Switch checked={emailNotifications} onCheckedChange={setEmailNotifications} />
                  </div>
                  <div className="flex items-center justify-between p-4 rounded-lg bg-secondary/50">
                    <div className="flex items-center gap-3">
                      <Bell className="w-5 h-5 text-[#4B39DA]" />
                      <div>
                        <p className="font-medium text-foreground">Push Notifications</p>
                        <p className="text-sm text-muted-foreground">Receive push notifications</p>
                      </div>
                    </div>
                    <Switch checked={pushNotifications} onCheckedChange={setPushNotifications} />
                  </div>
                  <div className="flex items-center justify-between p-4 rounded-lg bg-secondary/50">
                    <div className="flex items-center gap-3">
                      <Mail className="w-5 h-5 text-[#4B39DA]" />
                      <div>
                        <p className="font-medium text-foreground">Weekly Digest</p>
                        <p className="text-sm text-muted-foreground">Weekly summary of your activity</p>
                      </div>
                    </div>
                    <Switch checked={weeklyDigest} onCheckedChange={setWeeklyDigest} />
                  </div>
                  <div className="flex items-center justify-between p-4 rounded-lg bg-secondary/50">
                    <div className="flex items-center gap-3">
                      <Mail className="w-5 h-5 text-[#4B39DA]" />
                      <div>
                        <p className="font-medium text-foreground">Marketing Emails</p>
                        <p className="text-sm text-muted-foreground">Receive product updates and offers</p>
                      </div>
                    </div>
                    <Switch checked={marketingEmails} onCheckedChange={setMarketingEmails} />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Appearance Settings */}
          {activeSection === "appearance" && (
            <div className="space-y-6">
              <div className="glass-card rounded-xl p-6">
                <h2 className="text-lg font-semibold text-foreground mb-4">Theme</h2>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    onClick={() => setTheme("light")}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      theme === "light"
                        ? "border-[#4B39DA] bg-[#4B39DA]/10"
                        : "border-border bg-secondary/50 hover:border-[#4B39DA]/50"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Sun className="w-6 h-6 text-[#F59E0B]" />
                      <span className="font-medium text-foreground">Light Mode</span>
                    </div>
                    {theme === "light" && (
                      <Check className="w-5 h-5 text-[#4B39DA] mt-2" />
                    )}
                  </button>
                  <button
                    onClick={() => setTheme("dark")}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      theme === "dark"
                        ? "border-[#4B39DA] bg-[#4B39DA]/10"
                        : "border-border bg-secondary/50 hover:border-[#4B39DA]/50"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Moon className="w-6 h-6 text-[#4B39DA]" />
                      <span className="font-medium text-foreground">Dark Mode</span>
                    </div>
                    {theme === "dark" && (
                      <Check className="w-5 h-5 text-[#4B39DA] mt-2" />
                    )}
                  </button>
                </div>
              </div>

              <div className="glass-card rounded-xl p-6">
                <h2 className="text-lg font-semibold text-foreground mb-4">Language</h2>
                <div className="flex items-center gap-3 p-4 rounded-lg bg-secondary/50">
                  <Globe className="w-5 h-5 text-[#4B39DA]" />
                  <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="flex-1 bg-transparent text-foreground focus:outline-none cursor-pointer"
                  >
                    <option value="en">English (US)</option>
                    <option value="es">Spanish</option>
                    <option value="fr">French</option>
                    <option value="de">German</option>
                    <option value="zh">Chinese</option>
                    <option value="ja">Japanese</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Billing Settings */}
          {activeSection === "billing" && (
            <div className="space-y-6">
              <div className="glass-card rounded-xl p-6">
                <h2 className="text-lg font-semibold text-foreground mb-4">Current Plan</h2>
                <div className="p-4 rounded-xl bg-gradient-to-r from-[#4B39DA]/20 to-[#CC2C6B]/20 border border-[#4B39DA]/30">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="px-2 py-1 rounded-full bg-[#4B39DA] text-white text-xs font-medium">
                        PRO
                      </span>
                      <h3 className="text-xl font-bold text-foreground mt-2">Pro Plan</h3>
                      <p className="text-muted-foreground">1000 credits/month, all features</p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-foreground">$19</p>
                      <p className="text-sm text-muted-foreground">/month</p>
                    </div>
                  </div>
                  <div className="mt-4 pt-4 border-t border-border">
                    <p className="text-sm text-muted-foreground">
                      Next billing date: April 9, 2026
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex gap-3">
                  <Button variant="outline" className="bg-secondary/50 border-border text-foreground hover:bg-secondary rounded-xl">
                    Change Plan
                  </Button>
                  <Button variant="outline" className="bg-secondary/50 border-border text-[#CC2C6B] hover:bg-secondary rounded-xl">
                    Cancel Subscription
                  </Button>
                </div>
              </div>

              <div className="glass-card rounded-xl p-6">
                <h2 className="text-lg font-semibold text-foreground mb-4">Payment Method</h2>
                <div className="flex items-center gap-4 p-4 rounded-lg bg-secondary/50">
                  <div className="w-12 h-8 rounded bg-gradient-to-r from-[#1A1F71] to-[#2B3990] flex items-center justify-center">
                    <span className="text-white text-xs font-bold">VISA</span>
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-foreground">**** **** **** 4242</p>
                    <p className="text-sm text-muted-foreground">Expires 12/2028</p>
                  </div>
                  <Button variant="outline" size="sm" className="bg-secondary/50 border-border text-foreground hover:bg-secondary rounded-lg">
                    Update
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* Privacy Settings */}
          {activeSection === "privacy" && (
            <div className="space-y-6">
              <div className="glass-card rounded-xl p-6">
                <h2 className="text-lg font-semibold text-foreground mb-4">Data & Privacy</h2>
                <div className="space-y-4">
                  <Button variant="outline" className="w-full justify-start bg-secondary/50 border-border text-foreground hover:bg-secondary rounded-xl h-auto py-4">
                    <Download className="w-5 h-5 mr-3 text-[#4B39DA]" />
                    <div className="text-left">
                      <p className="font-medium">Download Your Data</p>
                      <p className="text-sm text-muted-foreground">Get a copy of all your data</p>
                    </div>
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-secondary/50 border-border text-[#CC2C6B] hover:bg-secondary rounded-xl h-auto py-4">
                    <Trash2 className="w-5 h-5 mr-3" />
                    <div className="text-left">
                      <p className="font-medium">Delete Account</p>
                      <p className="text-sm text-muted-foreground">Permanently delete your account and data</p>
                    </div>
                  </Button>
                </div>
              </div>

              <div className="glass-card rounded-xl p-6 border-[#CC2C6B]/30">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-[#CC2C6B] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-medium text-foreground">Danger Zone</h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      Once you delete your account, there is no going back. Please be certain.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
