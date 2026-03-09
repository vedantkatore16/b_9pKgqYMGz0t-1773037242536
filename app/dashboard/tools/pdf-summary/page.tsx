"use client"

import { useState, useCallback } from "react"
import { useDropzone } from "react-dropzone"
import {
  FileText,
  Upload,
  X,
  Copy,
  Download,
  RefreshCw,
  CheckCircle2,
  ArrowLeft,
  Sparkles,
  FileIcon,
  Loader2,
} from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

type ProcessingState = "idle" | "uploading" | "processing" | "complete"

interface UploadedFile {
  name: string
  size: number
  type: string
}

export default function PDFSummaryPage() {
  const [file, setFile] = useState<UploadedFile | null>(null)
  const [processingState, setProcessingState] = useState<ProcessingState>("idle")
  const [uploadProgress, setUploadProgress] = useState(0)
  const [summary, setSummary] = useState("")
  const [copied, setCopied] = useState(false)

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      const uploadedFile = acceptedFiles[0]
      setFile({
        name: uploadedFile.name,
        size: uploadedFile.size,
        type: uploadedFile.type,
      })
      simulateUpload()
    }
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "application/pdf": [".pdf"],
    },
    maxFiles: 1,
  })

  const simulateUpload = async () => {
    setProcessingState("uploading")
    setUploadProgress(0)

    // Simulate upload progress
    for (let i = 0; i <= 100; i += 10) {
      await new Promise((resolve) => setTimeout(resolve, 100))
      setUploadProgress(i)
    }

    setProcessingState("processing")

    // Simulate AI processing
    await new Promise((resolve) => setTimeout(resolve, 2500))

    setSummary(`**Document Summary**

This comprehensive research paper explores the intersection of artificial intelligence and modern education systems. The study examines how AI-powered tools can enhance learning outcomes for students across various disciplines.

**Key Findings:**

1. **Personalized Learning**: AI systems can adapt to individual learning styles, providing customized content delivery that improves retention rates by up to 40%.

2. **Automated Assessment**: Machine learning algorithms enable instant feedback on assignments, reducing grading time by 70% while maintaining accuracy.

3. **Accessibility Improvements**: Natural language processing tools make educational content more accessible to students with different needs and learning abilities.

4. **Engagement Metrics**: Students using AI-enhanced platforms showed 35% higher engagement rates compared to traditional learning methods.

**Recommendations:**

- Implement AI tutoring systems alongside human instruction
- Develop robust data privacy frameworks
- Train educators on effective AI tool integration
- Create feedback loops for continuous system improvement

**Conclusion:**

The integration of AI in education represents a transformative opportunity to democratize quality learning experiences while supporting educators in delivering more effective instruction.`)

    setProcessingState("complete")
  }

  const handleReset = () => {
    setFile(null)
    setProcessingState("idle")
    setUploadProgress(0)
    setSummary("")
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(summary)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleDownload = () => {
    const blob = new Blob([summary], { type: "text/plain" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `summary-${file?.name.replace(".pdf", "")}.txt`
    a.click()
  }

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + " B"
    if (bytes < 1048576) return (bytes / 1024).toFixed(1) + " KB"
    return (bytes / 1048576).toFixed(1) + " MB"
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6 fade-in">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <Link
          href="/dashboard"
          className="p-2 rounded-xl bg-white/5 hover:bg-white/10 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-[#9D9BB3]" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#4B39DA] to-[#6B5DD3] flex items-center justify-center">
              <FileText className="w-5 h-5 text-white" />
            </div>
            PDF Summary
          </h1>
          <p className="text-[#9D9BB3] mt-1">Upload a PDF and generate AI-powered summaries</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upload Section */}
        <div className="glass-card rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Upload Document</h2>

          {processingState === "idle" ? (
            <div
              {...getRootProps()}
              className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all duration-300 ${
                isDragActive
                  ? "border-[#4B39DA] bg-[#4B39DA]/10"
                  : "border-white/20 hover:border-[#4B39DA]/50 hover:bg-white/5"
              }`}
            >
              <input {...getInputProps()} />
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#4B39DA]/20 to-[#CC2C6B]/20 flex items-center justify-center mx-auto mb-4">
                <Upload className="w-8 h-8 text-[#4B39DA]" />
              </div>
              <p className="text-white font-medium mb-2">
                {isDragActive ? "Drop your PDF here" : "Drag & drop your PDF here"}
              </p>
              <p className="text-sm text-[#9D9BB3] mb-4">or click to browse files</p>
              <Button
                variant="outline"
                className="border-white/20 bg-white/5 text-white hover:bg-white/10 rounded-xl"
              >
                Select File
              </Button>
              <p className="text-xs text-[#9D9BB3] mt-4">Supported: PDF (max 25MB)</p>
            </div>
          ) : (
            <div className="space-y-4">
              {/* File Info */}
              <div className="flex items-center gap-4 p-4 rounded-xl bg-white/5">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#4B39DA]/20 to-[#CC2C6B]/20 flex items-center justify-center">
                  <FileIcon className="w-6 h-6 text-[#4B39DA]" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-white truncate">{file?.name}</p>
                  <p className="text-sm text-[#9D9BB3]">{file && formatFileSize(file.size)}</p>
                </div>
                {processingState === "complete" && (
                  <button
                    onClick={handleReset}
                    className="p-2 rounded-lg hover:bg-white/10 transition-colors"
                  >
                    <X className="w-5 h-5 text-[#9D9BB3]" />
                  </button>
                )}
              </div>

              {/* Progress States */}
              {processingState === "uploading" && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#CFCBFF]">Uploading...</span>
                    <span className="text-white font-medium">{uploadProgress}%</span>
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[#4B39DA] to-[#CC2C6B] rounded-full transition-all duration-300"
                      style={{ width: `${uploadProgress}%` }}
                    />
                  </div>
                </div>
              )}

              {processingState === "processing" && (
                <div className="flex flex-col items-center py-8">
                  <div className="relative">
                    <div className="w-16 h-16 rounded-2xl gradient-btn flex items-center justify-center pulse-glow">
                      <Sparkles className="w-8 h-8 text-white animate-pulse" />
                    </div>
                  </div>
                  <p className="text-white font-medium mt-4">Analyzing document...</p>
                  <p className="text-sm text-[#9D9BB3] mt-1">AI is extracting key insights</p>
                  <div className="flex items-center gap-1 mt-4">
                    <div className="w-2 h-2 rounded-full bg-[#4B39DA] typing-dot" />
                    <div className="w-2 h-2 rounded-full bg-[#4B39DA] typing-dot" />
                    <div className="w-2 h-2 rounded-full bg-[#4B39DA] typing-dot" />
                  </div>
                </div>
              )}

              {processingState === "complete" && (
                <div className="flex items-center gap-2 p-3 rounded-xl bg-green-500/10 border border-green-500/20">
                  <CheckCircle2 className="w-5 h-5 text-green-400" />
                  <span className="text-green-400 font-medium">Summary generated successfully</span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Summary Output */}
        <div className="glass-card rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-white">Summary Output</h2>
            {processingState === "complete" && (
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleCopy}
                  className="text-[#9D9BB3] hover:text-white hover:bg-white/10 rounded-lg"
                >
                  {copied ? (
                    <CheckCircle2 className="w-4 h-4 mr-1 text-green-400" />
                  ) : (
                    <Copy className="w-4 h-4 mr-1" />
                  )}
                  {copied ? "Copied!" : "Copy"}
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleDownload}
                  className="text-[#9D9BB3] hover:text-white hover:bg-white/10 rounded-lg"
                >
                  <Download className="w-4 h-4 mr-1" />
                  Export
                </Button>
              </div>
            )}
          </div>

          {processingState === "idle" && (
            <div className="flex flex-col items-center justify-center h-64 text-center">
              <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-4">
                <FileText className="w-8 h-8 text-[#9D9BB3]" />
              </div>
              <p className="text-[#9D9BB3]">Upload a PDF to see the summary here</p>
            </div>
          )}

          {(processingState === "uploading" || processingState === "processing") && (
            <div className="h-64 flex flex-col items-center justify-center">
              <Loader2 className="w-8 h-8 text-[#4B39DA] animate-spin mb-4" />
              <p className="text-[#9D9BB3]">Waiting for summary...</p>
            </div>
          )}

          {processingState === "complete" && (
            <div className="space-y-4">
              <div className="h-80 overflow-y-auto pr-2 space-y-3">
                {summary.split("\n\n").map((paragraph, index) => (
                  <p
                    key={index}
                    className={`text-sm leading-relaxed fade-in ${
                      paragraph.startsWith("**")
                        ? "text-white font-semibold"
                        : paragraph.startsWith("- ") || paragraph.match(/^\d\./)
                        ? "text-[#CFCBFF] pl-4"
                        : "text-[#CFCBFF]"
                    }`}
                    style={{ animationDelay: `${index * 0.05}s` }}
                  >
                    {paragraph.replace(/\*\*/g, "")}
                  </p>
                ))}
              </div>

              <div className="flex gap-3 pt-4 border-t border-white/10">
                <Button
                  onClick={handleReset}
                  className="flex-1 gradient-btn text-white border-0 rounded-xl"
                >
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Summarize Another
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
