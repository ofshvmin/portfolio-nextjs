"use server"

import React from "react"
import { Resend } from "resend"
import { validateString, getErrorMessage } from "@/lib/utils"
import ContactFormEmail from "@/email/contact-form-email"
import "server-only"

const resend = new Resend(process.env.RESEND_API_KEY)

export const sendEmail = async (formData: FormData) => {
  "use server"

  const senderEmail = formData.get("senderEmail")
  const message = formData.get("message")

  if (!validateString(senderEmail, 500)) {
    return {
      error: "That email address couldn't be read. Check it and try again.",
    }
  }
  if (!validateString(message, 5000)) {
    return {
      error: "That message couldn't be read. Check it and try again.",
    }
  }

  try {
    // resend@5 resolves with { data, error } instead of throwing on API
    // errors, so the error has to be checked explicitly.
    const { data, error } = await resend.emails.send({
      from: "DankoDev <noreply@dankodev.com>",
      to: "info@dankodev.com",
      subject: "DankoDev Website Inquiry",
      replyTo: senderEmail as string,
      react: React.createElement(ContactFormEmail, {
        message: message as string,
        senderEmail: senderEmail as string,
      }),
    })

    if (error) {
      console.error("Resend rejected the contact form email:", error)
      return {
        error: getErrorMessage(error),
      }
    }

    return {
      data,
    }
  } catch (error: unknown) {
    // Network/transport failures still throw.
    console.error("Failed to send contact form email:", error)
    return {
      error: getErrorMessage(error),
    }
  }
}
