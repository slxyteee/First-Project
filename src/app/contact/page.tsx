"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { SectionReveal } from "@/components/SectionReveal"
import { MagneticButton } from "@/components/MagneticButton"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    projectType: "",
    budget: "",
    location: "",
    message: "",
  })
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validate = () => {
    const newErrors: Record<string, string> = {}
    if (!formData.name.trim()) newErrors.name = "Required"
    if (!formData.email.trim()) newErrors.email = "Required"
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Invalid email"
    if (!formData.message.trim()) newErrors.message = "Required"
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validate()) {
      setSubmitted(true)
      setTimeout(() => {
        setSubmitted(false)
        setFormData({
          name: "", email: "", phone: "", company: "",
          projectType: "", budget: "", location: "", message: "",
        })
      }, 5000)
    }
  }

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev }
        delete next[field]
        return next
      })
    }
  }

  const inputClass = (field: string) =>
    `w-full bg-transparent border-b pb-3 text-sm outline-none transition-colors duration-300 font-body ${
      errors[field]
        ? "border-red-500/50 text-red-400 placeholder:text-red-400/30"
        : "border-gold/10 text-ivory placeholder:text-ivory/20 focus:border-gold/40"
    }`

  return (
    <>
      <section className="pt-36 pb-16 md:pt-44 md:pb-20 px-6 md:px-10 bg-obsidian">
        <div className="max-w-[1440px] mx-auto">
          <SectionReveal>
            <span className="text-xs tracking-[0.3em] uppercase text-gold/60 font-body">Connect</span>
            <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl text-ivory mt-4 leading-tight">
              Let&apos;s Create<br />
              <span className="gold-text">Together</span>
            </h1>
            <p className="text-base md:text-lg text-ivory/50 mt-6 max-w-xl font-body">
              We welcome inquiries from discerning clients, collaborators, and 
              visionaries who share our commitment to extraordinary design.
            </p>
          </SectionReveal>
        </div>
      </section>

      <section className="pb-24 md:pb-36 px-6 md:px-10 bg-obsidian">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
            <div className="lg:col-span-5">
              <SectionReveal>
                <div className="space-y-10">
                  <div>
                    <h3 className="font-heading text-xl text-ivory mb-4">Our Studios</h3>
                    <div className="space-y-4">
                      {[
                        { city: "Geneva", addr: "Quai des Bergues 27, 1201 Genève" },
                        { city: "London", addr: "Mayfair, London W1K 3JR" },
                        { city: "Dubai", addr: "DIFC, Gate Village, Dubai" },
                        { city: "Singapore", addr: "Marina Bay Financial Centre" },
                      ].map((studio) => (
                        <div key={studio.city} className="flex items-start gap-3">
                          <span className="text-gold text-[10px] tracking-[0.2em] uppercase w-16 shrink-0 font-body">
                            {studio.city}
                          </span>
                          <span className="text-sm text-ivory/50 font-body">{studio.addr}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="border-t border-gold/5 pt-8">
                    <h3 className="font-heading text-xl text-ivory mb-4">Contact</h3>
                    <div className="space-y-3">
                      <p className="text-sm text-ivory/50 font-body">E: enquire@obsidianatelier.com</p>
                      <p className="text-sm text-ivory/50 font-body">T: +41 22 555 0198</p>
                    </div>
                  </div>

                  <div className="border-t border-gold/5 pt-8">
                    <h3 className="font-heading text-xl text-ivory mb-4">Press & Careers</h3>
                    <p className="text-sm text-ivory/50 font-body">
                      For press inquiries: press@obsidianatelier.com<br />
                      For career opportunities: careers@obsidianatelier.com
                    </p>
                  </div>
                </div>
              </SectionReveal>
            </div>

            <div className="lg:col-span-6 lg:col-start-7">
              <SectionReveal delay={0.2}>
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="border border-gold/10 p-12 text-center"
                  >
                    <span className="font-heading text-7xl text-gold/20 block">&ldquo;</span>
                    <h3 className="font-heading text-3xl text-gold mt-4">
                      Thank You
                    </h3>
                    <p className="text-ivory/50 mt-6 font-body">
                      Your inquiry has been received with care. A member of our team 
                      will respond within 24 hours to discuss your vision.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <input
                          type="text"
                          placeholder="Full Name *"
                          value={formData.name}
                          onChange={(e) => handleChange("name", e.target.value)}
                          className={inputClass("name")}
                        />
                        {errors.name && <span className="text-[10px] text-red-400/60 mt-1 block font-body">{errors.name}</span>}
                      </div>
                      <div>
                        <input
                          type="email"
                          placeholder="Email Address *"
                          value={formData.email}
                          onChange={(e) => handleChange("email", e.target.value)}
                          className={inputClass("email")}
                        />
                        {errors.email && <span className="text-[10px] text-red-400/60 mt-1 block font-body">{errors.email}</span>}
                      </div>
                      <div>
                        <input
                          type="tel"
                          placeholder="Phone Number"
                          value={formData.phone}
                          onChange={(e) => handleChange("phone", e.target.value)}
                          className={inputClass("phone")}
                        />
                      </div>
                      <div>
                        <input
                          type="text"
                          placeholder="Company / Organization"
                          value={formData.company}
                          onChange={(e) => handleChange("company", e.target.value)}
                          className={inputClass("company")}
                        />
                      </div>
                      <div>
                        <input
                          type="text"
                          placeholder="Project Type"
                          value={formData.projectType}
                          onChange={(e) => handleChange("projectType", e.target.value)}
                          className={inputClass("projectType")}
                        />
                      </div>
                      <div>
                        <input
                          type="text"
                          placeholder="Budget Range"
                          value={formData.budget}
                          onChange={(e) => handleChange("budget", e.target.value)}
                          className={inputClass("budget")}
                        />
                      </div>
                    </div>
                    <div>
                      <input
                        type="text"
                        placeholder="Project Location"
                        value={formData.location}
                        onChange={(e) => handleChange("location", e.target.value)}
                        className={inputClass("location")}
                      />
                    </div>
                    <div>
                      <textarea
                        placeholder="Tell us about your vision *"
                        value={formData.message}
                        onChange={(e) => handleChange("message", e.target.value)}
                        rows={5}
                        className={`${inputClass("message")} resize-none`}
                      />
                      {errors.message && <span className="text-[10px] text-red-400/60 mt-1 block font-body">{errors.message}</span>}
                    </div>
                    <div className="pt-4">
                      <MagneticButton onClick={handleSubmit as () => void}>
                        <span className="block w-full text-center py-4 border border-gold text-gold text-xs tracking-[0.2em] uppercase hover:bg-gold hover:text-obsidian transition-all duration-500 font-body">
                          Submit Inquiry
                        </span>
                      </MagneticButton>
                    </div>
                    <p className="text-[10px] text-ivory/20 text-center font-body">
                      All inquiries are treated with the utmost confidentiality.
                    </p>
                  </form>
                )}
              </SectionReveal>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
