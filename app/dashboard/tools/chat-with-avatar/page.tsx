"use client"

import { useState, useRef, useEffect } from "react"
import {
  MessageCircle,
  Send,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  ArrowLeft,
  Sparkles,
  MoreVertical,
  Download,
  Trash2,
  User,
} from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
}

interface Avatar {
  id: string
  name: string
  personality: string
  color: string
  emoji: string
}

const avatars: Avatar[] = [
  { id: "1", name: "Professor Sage", personality: "Academic & Wise", color: "from-[#4B39DA] to-[#6B5DD3]", emoji: "S" },
  { id: "2", name: "Creative Luna", personality: "Artistic & Inspiring", color: "from-[#CC2C6B] to-[#E85B8D]", emoji: "L" },
  { id: "3", name: "Tech Max", personality: "Technical & Precise", color: "from-[#4B39DA] to-[#CC2C6B]", emoji: "M" },
]

const sampleResponses = [
  "That's a fascinating question! Let me think about this from multiple perspectives. In my experience, the key to understanding complex topics lies in breaking them down into smaller, digestible pieces.",
  "I appreciate you sharing that with me. Based on what you've described, I would recommend taking a systematic approach to solve this challenge.",
  "Great observation! This reminds me of some interesting concepts in cognitive science. Would you like me to elaborate on any specific aspect?",
  "You're making excellent progress! Remember, learning is a journey, not a destination. Let me help you explore this topic further.",
]

export default function ChatWithAvatarPage() {
  const [selectedAvatar, setSelectedAvatar] = useState<Avatar | null>(null)
  const [messages, setMessages] = useState<Message[]>([])
  const [inputValue, setInputValue] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const [isMicActive, setIsMicActive] = useState(false)
  const [isSoundEnabled, setIsSoundEnabled] = useState(true)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSelectAvatar = (avatar: Avatar) => {
    setSelectedAvatar(avatar)
    setMessages([
      {
        id: "welcome",
        role: "assistant",
        content: `Hello! I'm ${avatar.name}, your ${avatar.personality.toLowerCase()} AI companion. How can I assist you today?`,
        timestamp: new Date(),
      },
    ])
  }

  const handleSendMessage = async () => {
    if (!inputValue.trim() || !selectedAvatar) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: inputValue,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputValue("")
    setIsTyping(true)

    // Simulate AI response delay
    await new Promise((resolve) => setTimeout(resolve, 1500 + Math.random() * 1000))

    const assistantMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: "assistant",
      content: sampleResponses[Math.floor(Math.random() * sampleResponses.length)],
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, assistantMessage])
    setIsTyping(false)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })
  }

  const handleClearChat = () => {
    if (selectedAvatar) {
      setMessages([
        {
          id: "welcome",
          role: "assistant",
          content: `Hello! I'm ${selectedAvatar.name}, your ${selectedAvatar.personality.toLowerCase()} AI companion. How can I assist you today?`,
          timestamp: new Date(),
        },
      ])
    }
  }

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col fade-in">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <Link
          href="/dashboard"
          className="p-2 rounded-xl bg-white/5 hover:bg-white/10 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-[#9D9BB3]" />
        </Link>
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#6B5DD3] to-[#8B7DE3] flex items-center justify-center">
              <MessageCircle className="w-5 h-5 text-white" />
            </div>
            Chat with Avatar
          </h1>
          <p className="text-[#9D9BB3] mt-1">Engage in conversations with your AI companions</p>
        </div>
      </div>

      {!selectedAvatar ? (
        /* Avatar Selection */
        <div className="flex-1 flex flex-col items-center justify-center">
          <div className="w-20 h-20 rounded-2xl gradient-btn flex items-center justify-center mb-6 pulse-glow">
            <User className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-xl font-semibold text-white mb-2">Select an Avatar</h2>
          <p className="text-[#9D9BB3] mb-8 text-center max-w-md">
            Choose an AI companion to start your conversation
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-2xl">
            {avatars.map((avatar, index) => (
              <button
                key={avatar.id}
                onClick={() => handleSelectAvatar(avatar)}
                className="glass-card rounded-2xl p-6 text-left fade-in hover:scale-105 transition-transform duration-300"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${avatar.color} flex items-center justify-center mb-4 mx-auto`}
                >
                  <span className="text-2xl font-bold text-white">{avatar.emoji}</span>
                </div>
                <h3 className="text-lg font-semibold text-white text-center mb-1">{avatar.name}</h3>
                <p className="text-sm text-[#9D9BB3] text-center">{avatar.personality}</p>
              </button>
            ))}
          </div>
        </div>
      ) : (
        /* Chat Interface */
        <div className="flex-1 flex flex-col glass-card rounded-2xl overflow-hidden">
          {/* Chat Header */}
          <div className="flex items-center justify-between p-4 border-b border-white/10">
            <div className="flex items-center gap-3">
              <div
                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${selectedAvatar.color} flex items-center justify-center`}
              >
                <span className="text-lg font-bold text-white">{selectedAvatar.emoji}</span>
              </div>
              <div>
                <h3 className="font-semibold text-white">{selectedAvatar.name}</h3>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-400" />
                  <span className="text-xs text-[#9D9BB3]">Online</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsSoundEnabled(!isSoundEnabled)}
                className={`p-2 rounded-lg transition-colors ${
                  isSoundEnabled ? "bg-white/10 text-white" : "text-[#9D9BB3] hover:bg-white/5"
                }`}
              >
                {isSoundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
              </button>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="p-2 rounded-lg text-[#9D9BB3] hover:bg-white/5 transition-colors">
                    <MoreVertical className="w-5 h-5" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="bg-[#1E1B3A] border-white/10 text-white">
                  <DropdownMenuItem
                    className="cursor-pointer hover:bg-white/5"
                    onClick={() => {
                      const chatContent = messages.map((m) => `${m.role}: ${m.content}`).join("\n\n")
                      const blob = new Blob([chatContent], { type: "text/plain" })
                      const url = URL.createObjectURL(blob)
                      const a = document.createElement("a")
                      a.href = url
                      a.download = `chat-${selectedAvatar.name}.txt`
                      a.click()
                    }}
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Save Chat
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    className="cursor-pointer hover:bg-white/5 text-[#CC2C6B]"
                    onClick={handleClearChat}
                  >
                    <Trash2 className="w-4 h-4 mr-2" />
                    Clear Chat
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    className="cursor-pointer hover:bg-white/5"
                    onClick={() => setSelectedAvatar(null)}
                  >
                    <User className="w-4 h-4 mr-2" />
                    Change Avatar
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message, index) => (
              <div
                key={message.id}
                className={`flex ${message.role === "user" ? "justify-end" : "justify-start"} fade-in`}
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div
                  className={`flex gap-3 max-w-[80%] ${
                    message.role === "user" ? "flex-row-reverse" : ""
                  }`}
                >
                  {/* Avatar */}
                  <div
                    className={`w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center ${
                      message.role === "user"
                        ? "bg-gradient-to-br from-[#4B39DA] to-[#CC2C6B]"
                        : `bg-gradient-to-br ${selectedAvatar.color}`
                    }`}
                  >
                    {message.role === "user" ? (
                      <span className="text-xs font-bold text-white">You</span>
                    ) : (
                      <span className="text-xs font-bold text-white">{selectedAvatar.emoji}</span>
                    )}
                  </div>

                  {/* Message Bubble */}
                  <div
                    className={`rounded-2xl px-4 py-3 ${
                      message.role === "user"
                        ? "bg-gradient-to-r from-[#4B39DA] to-[#6B5DD3] text-white"
                        : "bg-white/10 text-[#CFCBFF]"
                    }`}
                  >
                    <p className="text-sm leading-relaxed">{message.content}</p>
                    <p
                      className={`text-xs mt-2 ${
                        message.role === "user" ? "text-white/60" : "text-[#9D9BB3]"
                      }`}
                    >
                      {formatTime(message.timestamp)}
                    </p>
                  </div>
                </div>
              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex justify-start fade-in">
                <div className="flex gap-3 max-w-[80%]">
                  <div
                    className={`w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center bg-gradient-to-br ${selectedAvatar.color}`}
                  >
                    <span className="text-xs font-bold text-white">{selectedAvatar.emoji}</span>
                  </div>
                  <div className="rounded-2xl px-4 py-3 bg-white/10">
                    <div className="flex items-center gap-1">
                      <div className="w-2 h-2 rounded-full bg-[#4B39DA] typing-dot" />
                      <div className="w-2 h-2 rounded-full bg-[#4B39DA] typing-dot" />
                      <div className="w-2 h-2 rounded-full bg-[#4B39DA] typing-dot" />
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-4 border-t border-white/10">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsMicActive(!isMicActive)}
                className={`p-3 rounded-xl transition-all ${
                  isMicActive
                    ? "gradient-btn text-white pulse-glow"
                    : "bg-white/5 text-[#9D9BB3] hover:bg-white/10"
                }`}
              >
                {isMicActive ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
              </button>

              <div className="flex-1 relative">
                <Input
                  type="text"
                  placeholder="Type your message..."
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  className="w-full h-12 px-4 bg-white/5 border-white/10 text-white placeholder:text-[#9D9BB3] rounded-xl focus:border-[#4B39DA] focus:ring-[#4B39DA]"
                />
              </div>

              <Button
                onClick={handleSendMessage}
                disabled={!inputValue.trim()}
                className="h-12 px-6 gradient-btn text-white border-0 rounded-xl disabled:opacity-50"
              >
                <Send className="w-5 h-5" />
              </Button>
            </div>

            {isMicActive && (
              <div className="mt-3 flex items-center justify-center gap-2 text-[#CC2C6B]">
                <div className="w-2 h-2 rounded-full bg-[#CC2C6B] animate-pulse" />
                <span className="text-sm">Listening...</span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
