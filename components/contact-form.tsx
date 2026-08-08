"use client"

import { useRef, useState } from "react"
import { motion, useReducedMotion } from "framer-motion"
import { sendEmail } from "@/actions/sendEmail"
import SubmitBtn from "./submit-btn"
import toast from "react-hot-toast"
import { PiWarningCircle } from "react-icons/pi"

type FieldErrors = {
  senderEmail?: string
  message?: string
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

/**
 * Validation runs client-side before the action fires, and reports inline next
 * to the field that failed. The toast is reserved for what the client cannot
 * know — a send that failed on the server.
 */
function validate(formData: FormData): FieldErrors {
  const errors: FieldErrors = {}
  const email = String(formData.get("senderEmail") ?? "").trim()
  const message = String(formData.get("message") ?? "").trim()

  if (!email) {
    errors.senderEmail = "Enter an email address so I can reply."
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.senderEmail = "That address looks incomplete. Check it and try again."
  } else if (email.length > 500) {
    errors.senderEmail = "That address is too long to send."
  }

  if (!message) {
    errors.message = "Tell me what you need built, in whatever detail you have."
  } else if (message.length < 20) {
    errors.message = "A sentence or two gives me enough to respond usefully."
  } else if (message.length > 5000) {
    errors.message = "That message is over 5,000 characters. Trim it a little."
  }

  return errors
}

export default function ContactForm() {
  const shouldReduceMotion = useReducedMotion()
  const formRef = useRef<HTMLFormElement>(null)
  const [errors, setErrors] = useState<FieldErrors>({})

  const fieldClass = (invalid: boolean) =>
    [
      "w-full rounded-inner bg-brand-surface px-4 text-brand-text-primary transition-colors duration-200",
      "border placeholder:text-brand-text-muted",
      invalid
        ? "border-brand-accent"
        : "border-brand-border hover:border-brand-border-hover focus:border-brand-accent",
    ].join(" ")

  return (
    <motion.div
      className="w-full"
      initial={{ opacity: shouldReduceMotion ? 1 : 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.6 }}
      viewport={{ once: true }}
    >
      <form
        ref={formRef}
        noValidate
        action={async (formData) => {
          const nextErrors = validate(formData)
          setErrors(nextErrors)

          if (Object.keys(nextErrors).length > 0) {
            // Move the visitor to the first thing that needs fixing.
            const firstInvalid = formRef.current?.querySelector<HTMLElement>(
              '[aria-invalid="true"]'
            )
            firstInvalid?.focus()
            return
          }

          const { error } = await sendEmail(formData)

          if (error) {
            // Leave the fields populated so the message isn't lost on retry.
            toast.error(error)
            return
          }

          toast.success("Message sent. I'll be in touch.")
          formRef.current?.reset()
        }}
        className="flex flex-col gap-5"
      >
        <div>
          <label
            htmlFor="senderEmail"
            className="mb-2 block font-mono text-[0.6875rem] uppercase tracking-label text-brand-text-muted"
          >
            Your email
          </label>
          <input
            id="senderEmail"
            name="senderEmail"
            type="email"
            autoComplete="email"
            maxLength={500}
            placeholder="you@company.com"
            aria-invalid={Boolean(errors.senderEmail)}
            aria-describedby={
              errors.senderEmail ? "senderEmail-error" : undefined
            }
            onChange={() =>
              errors.senderEmail &&
              setErrors((prev) => ({ ...prev, senderEmail: undefined }))
            }
            className={`${fieldClass(Boolean(errors.senderEmail))} h-14`}
          />
          <FieldError id="senderEmail-error" message={errors.senderEmail} />
        </div>

        <div>
          <label
            htmlFor="message"
            className="mb-2 block font-mono text-[0.6875rem] uppercase tracking-label text-brand-text-muted"
          >
            What you need built
          </label>
          <textarea
            id="message"
            name="message"
            maxLength={5000}
            placeholder="A short description of the problem, who it affects, and any deadline you're working against."
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "message-error" : undefined}
            onChange={() =>
              errors.message &&
              setErrors((prev) => ({ ...prev, message: undefined }))
            }
            className={`${fieldClass(Boolean(errors.message))} h-52 py-4`}
          />
          <FieldError id="message-error" message={errors.message} />
        </div>

        <div className="mt-1">
          <SubmitBtn />
        </div>
      </form>
    </motion.div>
  )
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null

  return (
    <p
      id={id}
      role="alert"
      className="mt-2 flex items-start gap-1.5 text-sm text-brand-accent"
    >
      <PiWarningCircle aria-hidden className="mt-[0.15em] shrink-0 text-base" />
      {message}
    </p>
  )
}
