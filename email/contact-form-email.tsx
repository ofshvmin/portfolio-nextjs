import React from "react"
import {
  Html,
  Body,
  Head,
  Heading,
  Hr,
  Container,
  Preview,
  Section,
  Text,
} from "@react-email/components"
import { Tailwind } from "@react-email/tailwind"

type ContactFormEmailProps = {
  message: string
  senderEmail: string
}

export default function ContactFormEmail({
  message,
  senderEmail,
}: ContactFormEmailProps) {
  return (
    <Html>
      <Head />
      <Preview>New inquiry from dankodev.com</Preview>
      <Tailwind>
        <Body className="bg-gray-100 text-black">
          <Container>
            {/*
              The email renders through @react-email/tailwind, which compiles
              its own utilities — app/globals.css is not available here, so the
              border has to be spelled out rather than reusing a site class.
            */}
            <Section className="bg-white border border-black/10 my-10 px-10 py-4 rounded-md">
              <Heading className="leading-tight">
                New inquiry via DankoDev website
              </Heading>
              <Text>{message}</Text>
              <Hr />
              <Text>Sender: {senderEmail}</Text>
            </Section>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  )
}
