import React from "react"
import { useFormStatus } from "react-dom"
import { PiCircleNotch, PiPaperPlaneTilt } from "react-icons/pi"

export default function SubmitBtn() {
  const { pending } = useFormStatus()

  return (
    <button
      type="submit"
      disabled={pending}
      /*
        Fixed width so the label swap on submit doesn't resize the button and
        shift the row beneath it.
      */
      className="group inline-flex h-12 w-[10.5rem] items-center justify-center gap-2 rounded-full bg-brand-accent-solid font-medium text-brand-on-accent shadow-panel transition-all duration-200 hover:bg-brand-accent-hover hover:shadow-panel-lift active:translate-y-px active:shadow-panel disabled:cursor-not-allowed disabled:opacity-70 disabled:shadow-panel"
    >
      {pending ? (
        <>
          <PiCircleNotch aria-hidden className="animate-spin text-base" />
          Sending
        </>
      ) : (
        <>
          Send message
          <PiPaperPlaneTilt
            aria-hidden
            className="text-sm transition-transform duration-200 ease-spring group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </>
      )}
    </button>
  )
}
