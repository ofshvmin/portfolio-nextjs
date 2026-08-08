import { Metadata } from "next"
import AboutPageContent from "./about-page-content"

export const metadata: Metadata = {
  title: "About",
  description:
    "The background, working approach, and technical range behind DankoDev, LLC — a solo software practice run by Daniel Mathews.",
}

export default function AboutPage() {
  return <AboutPageContent />
}
