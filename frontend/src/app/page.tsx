"use client"

import { SnsaIcon } from "@/components/useComp/general/SnsaIcon"

export default function Home() {
  return (
    <main className="flex min-h-[calc(100svh-3.5rem)] flex-col items-center justify-center bg-primary px-6 py-12 text-center text-primary-foreground">
      <div className="flex max-w-2xl -translate-y-4 flex-col items-center md:-translate-y-6">
        <SnsaIcon className="mb-6 aspect-square w-[clamp(5.5rem,18vw,11.25rem)]" />

        <h1 className="text-3xl font-bold tracking-tight md:text-5xl">
          Smart Notification System for Appliances
        </h1>

        <p className="mt-4 max-w-xl text-base text-primary-foreground/90 md:text-lg">
          Get instant alerts when a cycle finishes, a door stays open, or something needs attention.
        </p>
      </div>
    </main>
  )
}
