"use client"

import type React from "react"
import { useState } from "react"
import { Mail, Phone, MapPin, Send, ArrowUpRight, AlertCircle, CheckCircle2, Loader2 } from "lucide-react"
import Link from "next/link"

interface FormValues {
  firstName: string
  lastName: string
  email: string
  subject: string
  message: string
}

interface FormErrors {
  firstName?: string
  email?: string
  subject?: string
  message?: string
}

export function Contact() {
  const [values, setValues] = useState<FormValues>({
    firstName: "",
    lastName: "",
    email: "",
    subject: "",
    message: "",
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<"idle" | "submitting" | "error" | "submitted">("idle")
  const [copied, setCopied] = useState(false)

  const validate = (data: FormValues): FormErrors => {
    const nextErrors: FormErrors = {}
    if (!data.firstName.trim()) {
      nextErrors.firstName = "Enter your first name so I know how to address you."
    }
    if (!data.email.trim()) {
      nextErrors.email = "Enter an email address where I can reply."
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      nextErrors.email = "Enter a valid email address (for example, name@company.com)."
    }
    if (!data.subject.trim()) {
      nextErrors.subject = "Enter a brief subject for your inquiry."
    }
    if (!data.message.trim()) {
      nextErrors.message = "Write a short message describing your project or role."
    }
    return nextErrors
  }

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }))
    if (status === "error") {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  const buildFormattedBody = () => {
    const fullName = [values.firstName.trim(), values.lastName.trim()].filter(Boolean).join(" ")
    return `Name: ${fullName}\nEmail: ${values.email.trim()}\n\n${values.message.trim()}`
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const validationErrors = validate(values)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      setStatus("error")
      return
    }

    setErrors({})
    setStatus("submitting")

    window.setTimeout(() => {
      const mailtoUrl = `mailto:hashfironaldi@gmail.com?subject=${encodeURIComponent(
        values.subject.trim()
      )}&body=${encodeURIComponent(buildFormattedBody())}`
      setStatus("submitted")
      window.location.href = mailtoUrl
    }, 250)
  }

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(`Subject: ${values.subject.trim()}\n${buildFormattedBody()}`)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2500)
    } catch {
      setCopied(false)
    }
  }

  const handleReset = () => {
    setValues({
      firstName: "",
      lastName: "",
      email: "",
      subject: "",
      message: "",
    })
    setErrors({})
    setStatus("idle")
    setCopied(false)
  }

  return (
    <section id="contact" aria-labelledby="contact-heading" className="py-12 md:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between pb-6 mb-10 border-b border-rule">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-primary mb-2">
              05 / Direct Correspondence
            </p>
            <h2 id="contact-heading" className="font-serif text-3xl sm:text-4xl font-normal text-foreground">
              Get In Touch
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Direct Contact Info & Current Projects */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <h3 className="font-serif text-2xl font-normal text-foreground mb-4">Let&apos;s Work Together</h3>
              <p className="text-foreground/90 leading-relaxed">
                I&apos;m always interested in new opportunities and exciting projects. Whether you need a full-stack
                developer, frontend specialist, or someone to help with AI integration, I&apos;d love to hear from you.
              </p>
            </div>

            <div className="space-y-3 border-t border-b border-rule py-6">
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
                <Link
                  href="mailto:hashfironaldi@gmail.com"
                  className="inline-flex items-center min-h-[44px] text-foreground font-medium hover:text-primary transition-colors break-all"
                >
                  hashfironaldi@gmail.com
                </Link>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
                <Link
                  href="tel:+628975418334"
                  className="inline-flex items-center min-h-[44px] font-mono text-foreground font-medium hover:text-primary transition-colors"
                >
                  +628975418334
                </Link>
              </div>
              <div className="flex items-center gap-3 min-h-[44px]">
                <MapPin className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
                <span className="text-foreground">Cikarang, Jawa Barat, Indonesia</span>
              </div>
            </div>

            <div>
              <h4 className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-3">
                Current Projects
              </h4>
              <div className="space-y-2">
                <Link
                  href="https://www.slice.id/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between min-h-[44px] px-4 py-2.5 border border-rule bg-card text-sm font-medium text-foreground hover:border-primary hover:text-primary transition-colors"
                >
                  <span>Slice.id - Creator Management Platform</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
                <Link
                  href="https://olchat.ai/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between min-h-[44px] px-4 py-2.5 border border-rule bg-card text-sm font-medium text-foreground hover:border-primary hover:text-primary transition-colors"
                >
                  <span>Olchat.ai - AI Customer Service Platform</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          {/* Right Column: Accessible Contact Form with Explicit States */}
          <div className="lg:col-span-7 border border-rule bg-card p-6 sm:p-8">
            <div className="pb-4 mb-6 border-b border-rule flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
              <h3 className="font-serif text-2xl font-normal text-foreground">Send a Message</h3>
              <p className="font-mono text-xs text-muted-foreground">Direct email dispatch</p>
            </div>

            {status === "submitted" ? (
              <div role="status" aria-live="polite" className="space-y-5 py-4">
                <div className="flex items-start gap-3 p-4 border border-primary bg-background">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="text-sm">
                    <p className="font-semibold text-foreground mb-1">Email draft prepared for hashfironaldi@gmail.com</p>
                    <p className="text-muted-foreground">
                      Your default mail client was opened with your subject and message. If your browser blocked the
                      mail client, you can copy your formatted message below or email hashfironaldi@gmail.com directly.
                    </p>
                  </div>
                </div>

                <div className="p-4 border border-rule bg-background font-mono text-xs text-foreground whitespace-pre-wrap">
                  {`Subject: ${values.subject.trim()}\n${buildFormattedBody()}`}
                </div>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="inline-flex items-center justify-center min-h-[44px] px-4 py-2.5 border border-border bg-background text-foreground text-sm font-medium hover:border-primary hover:text-primary transition-colors"
                  >
                    {copied ? "Copied to Clipboard" : "Copy Message Text"}
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center justify-center min-h-[44px] px-4 py-2.5 bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity"
                  >
                    Write Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {status === "error" && Object.keys(errors).length > 0 && (
                  <div
                    role="alert"
                    aria-live="assertive"
                    className="flex items-start gap-3 p-4 border border-destructive bg-background text-sm"
                  >
                    <AlertCircle className="w-5 h-5 text-destructive shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-foreground">Please review the highlighted fields before sending.</p>
                      <p className="text-muted-foreground mt-0.5">
                        Required fields are marked below with specific instructions.
                      </p>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-first-name" className="block text-sm font-medium text-foreground mb-1.5">
                      First Name <span className="text-primary">*</span>
                    </label>
                    <input
                      id="contact-first-name"
                      name="firstName"
                      type="text"
                      required
                      autoComplete="given-name"
                      value={values.firstName}
                      onChange={(e) => handleChange("firstName", e.target.value)}
                      placeholder="First Name"
                      aria-invalid={Boolean(errors.firstName)}
                      aria-describedby={errors.firstName ? "error-first-name" : undefined}
                      className="w-full min-h-[44px] px-3.5 py-2 text-sm bg-background text-foreground border border-border placeholder:text-muted-foreground focus:border-primary"
                    />
                    {errors.firstName && (
                      <p id="error-first-name" className="mt-1.5 text-xs font-medium text-destructive">
                        {errors.firstName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-last-name" className="block text-sm font-medium text-foreground mb-1.5">
                      Last Name
                    </label>
                    <input
                      id="contact-last-name"
                      name="lastName"
                      type="text"
                      autoComplete="family-name"
                      value={values.lastName}
                      onChange={(e) => handleChange("lastName", e.target.value)}
                      placeholder="Last Name"
                      className="w-full min-h-[44px] px-3.5 py-2 text-sm bg-background text-foreground border border-border placeholder:text-muted-foreground focus:border-primary"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-foreground mb-1.5">
                    Email Address <span className="text-primary">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={values.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    placeholder="Email Address"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "error-email" : undefined}
                    className="w-full min-h-[44px] px-3.5 py-2 text-sm bg-background text-foreground border border-border placeholder:text-muted-foreground focus:border-primary"
                  />
                  {errors.email && (
                    <p id="error-email" className="mt-1.5 text-xs font-medium text-destructive">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-subject" className="block text-sm font-medium text-foreground mb-1.5">
                    Subject <span className="text-primary">*</span>
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    value={values.subject}
                    onChange={(e) => handleChange("subject", e.target.value)}
                    placeholder="Subject"
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? "error-subject" : undefined}
                    className="w-full min-h-[44px] px-3.5 py-2 text-sm bg-background text-foreground border border-border placeholder:text-muted-foreground focus:border-primary"
                  />
                  {errors.subject && (
                    <p id="error-subject" className="mt-1.5 text-xs font-medium text-destructive">
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-sm font-medium text-foreground mb-1.5">
                    Your Message <span className="text-primary">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={5}
                    value={values.message}
                    onChange={(e) => handleChange("message", e.target.value)}
                    placeholder="Your Message"
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? "error-message" : undefined}
                    className="w-full p-3.5 text-sm bg-background text-foreground border border-border placeholder:text-muted-foreground focus:border-primary"
                  />
                  {errors.message && (
                    <p id="error-message" className="mt-1.5 text-xs font-medium text-destructive">
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="inline-flex items-center justify-center w-full min-h-[44px] px-6 py-3 bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 active:opacity-80 disabled:opacity-60 transition-opacity"
                >
                  {status === "submitting" ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" aria-hidden="true" />
                      <span>Preparing Email Dispatch...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 mr-2" aria-hidden="true" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
