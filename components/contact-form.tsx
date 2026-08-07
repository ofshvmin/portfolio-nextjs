"use client"

import { useRef } from "react"
import { motion, useReducedMotion } from "framer-motion"
import { sendEmail } from "@/actions/sendEmail"
import SubmitBtn from "./submit-btn"
import toast from "react-hot-toast"

export default function ContactForm() {
  const shouldReduceMotion = useReducedMotion()
  const formRef = useRef<HTMLFormElement>(null)

  return (
    <motion.div
      className="w-full max-w-[38rem]"
      initial={{ opacity: shouldReduceMotion ? 1 : 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
    >
      <form
        ref={formRef}
        action={async (formData) => {
          const { error } = await sendEmail(formData)

          if (error) {
            // Leave the fields populated so the message isn't lost on retry.
            toast.error(error)
            return
          }

          toast.success("Message sent successfully!")
          formRef.current?.reset()
        }}
        className="flex flex-col"
      >
        <input
          name="senderEmail"
          type="email"
          required
          maxLength={500}
          placeholder="Your email"
          className="h-14 px-4 rounded-lg bg-brand-surface border border-brand-border text-brand-text-primary placeholder:text-brand-text-muted focus:border-brand-accent outline-none transition-all"
        />
        <textarea
          name="message"
          className="h-52 my-3 rounded-lg p-4 bg-brand-surface border border-brand-border text-brand-text-primary placeholder:text-brand-text-muted focus:border-brand-accent outline-none transition-all"
          required
          maxLength={5000}
          placeholder="Tell us about your project..."
        />
        <SubmitBtn />
      </form>
    </motion.div>
  )
}
