import Image from "next/image"
import { Button } from "@/components/ui/button"

const steps = [
  "Click the button below",
  "Enter your email & basic info",
  "Complete 3 to 5 required deals",
  "Receive your reward once verified",
]

export default function Page() {
  return (
    <main className="flex min-h-svh items-center justify-center bg-background px-5 py-12">
      <div className="flex w-full max-w-md flex-col items-center text-center">
        <div className="w-full max-w-xs overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
          <Image
            src="/images/gift-card.webp"
            alt="Gift card"
            width={800}
            height={520}
            className="h-auto w-full"
            priority
          />
        </div>

        <h1 className="mt-8 text-pretty text-2xl font-semibold leading-snug text-foreground sm:text-3xl">
          Follow these steps to receive your reward
        </h1>

        <ol className="mt-8 w-full space-y-4 text-left">
          {steps.map((step, index) => (
            <li key={step} className="flex items-start gap-3">
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-secondary text-sm font-medium text-secondary-foreground">
                {index + 1}
              </span>
              <span className="pt-0.5 leading-relaxed text-foreground">{step}</span>
            </li>
          ))}
        </ol>

        <Button asChild size="lg" className="mt-10 h-12 w-full text-base font-medium">
          <a href="https://giftclick.org/aff_c?offer_id=1157&aff_id=161358" rel="nofollow noopener noreferrer">
            Get Started
          </a>
        </Button>

        <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
          Available in selected countries - US, UK, AU, CA
        </p>
      </div>
    </main>
  )
}
