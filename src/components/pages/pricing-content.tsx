"use client";

import Image from "next/image";
import Link from "next/link";
import { Check, MessageCircle, Minus } from "lucide-react";
import { AnimatedSection } from "@/components/shared/animated-section";
import { GradientText } from "@/components/shared/gradient-text";
import { SectionHeader } from "@/components/shared/section-header";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import {
  formatEgp,
  maintenanceNotIncluded,
  maintenanceTiers,
  pricingFaqs,
  pricingPackages,
  systemMaintenance,
} from "@/data/pricing";
import { getWhatsAppUrl } from "@/lib/metadata";
import { cn } from "@/lib/utils";
import { useApp } from "@/providers/app-provider";

export function PricingContent() {
  const { t, locale } = useApp();
  const isAr = locale === "ar";

  return (
    <>
      <section className="relative overflow-hidden pb-16 pt-32">
        <Image
          src="/scenes/section-rocky-glow.jpg"
          alt=""
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/8 via-background/15 to-background/50 dark:from-background/25 dark:via-background/40 dark:to-background" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="mb-4 inline-block rounded-full border border-primary/30 bg-primary/15 px-4 py-1.5 text-xs font-medium uppercase tracking-wider text-primary">
              {t.pricing.badge}
            </span>
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              <GradientText as="span">{t.pricing.title}</GradientText>
            </h1>
            <p className="mt-6 text-base leading-relaxed text-white/75 sm:text-lg">
              {t.pricing.description}
            </p>
          </div>
        </div>
      </section>

      <AnimatedSection className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-3 lg:px-8">
          {pricingPackages.map((pkg) => {
            const name = isAr ? pkg.nameAr : pkg.name;
            const included = isAr ? pkg.includedAr : pkg.included;
            const notIncluded = isAr ? pkg.notIncludedAr : pkg.notIncluded;
            return (
              <div
                key={pkg.id}
                className={cn(
                  "flex flex-col rounded-2xl border bg-card p-6 sm:p-8 rtl:text-right",
                  pkg.highlighted
                    ? "order-first border-primary lg:order-none"
                    : "border-border dark:border-primary/15"
                )}
              >
                {pkg.highlighted && (
                  <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-primary">
                    {t.pricing.recommended}
                  </p>
                )}
                <h2 className="text-2xl font-bold text-foreground">{name}</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  {t.pricing.forWho}: {isAr ? pkg.forWhoAr : pkg.forWho}
                </p>
                <p className="mt-6 text-3xl font-bold text-foreground">
                  {pkg.from && (
                    <span className="me-2 text-sm font-medium text-muted-foreground">
                      {t.pricing.from}
                    </span>
                  )}
                  {formatEgp(pkg.price, isAr)}
                </p>

                <h3 className="mt-6 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {t.pricing.included}
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-foreground/90">
                  {included.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <h3 className="mt-5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {t.pricing.notIncluded}
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                  {notIncluded.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Minus className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {pkg.examples.length > 0 && (
                  <p className="mt-5 text-sm text-muted-foreground">
                    {t.pricing.examples}{" "}
                    {pkg.examples.map((example, index) => (
                      <span key={example.slug}>
                        {index > 0 && (isAr ? " و" : " and ")}
                        <Link
                          href={`/portfolio/${example.slug}`}
                          className="font-medium text-primary underline-offset-4 hover:underline"
                        >
                          {isAr ? example.nameAr : example.name}
                        </Link>
                      </span>
                    ))}
                  </p>
                )}

                <dl className="mt-6 space-y-2 border-t border-border pt-5 text-sm">
                  <div className="flex justify-between gap-4">
                    <dt className="text-muted-foreground">{t.pricing.duration}</dt>
                    <dd className="text-end text-foreground">{isAr ? pkg.durationAr : pkg.duration}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-muted-foreground">{t.pricing.freeEdits}</dt>
                    <dd className="text-end text-foreground">{isAr ? pkg.freeEditsAr : pkg.freeEdits}</dd>
                  </div>
                </dl>

                <div className="mt-auto pt-6">
                  <Button asChild variant={pkg.highlighted ? "default" : "outline"} className="w-full">
                    <a
                      href={getWhatsAppUrl(t.pricing.packageMessage.replace("{package}", name))}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {t.pricing.choose}
                    </a>
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
        <p className="mx-auto mt-8 max-w-3xl px-4 text-center text-sm text-foreground/90">
          {t.pricing.terms}
        </p>
      </AnimatedSection>

      <AnimatedSection id="maintenance" className="py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title={t.pricing.maintenanceTitle}
            description={t.pricing.maintenanceDescription}
          />
          <div className="grid gap-6 sm:grid-cols-2">
            {maintenanceTiers.map((tier) => (
              <div
                key={tier.id}
                className="rounded-2xl border border-border bg-card p-6 sm:p-8 rtl:text-right dark:border-primary/15"
              >
                <p className="text-3xl font-bold text-foreground">
                  {formatEgp(tier.price, isAr)}
                  <span className="ms-2 text-sm font-medium text-muted-foreground">
                    {t.pricing.perMonth}
                  </span>
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {isAr ? tier.appliesToAr : tier.appliesTo}
                </p>
                <ul className="mt-5 space-y-2 text-sm text-foreground/90">
                  {(isAr ? tier.includedAr : tier.included).map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-6 text-center text-sm text-foreground">{t.pricing.yearly}</p>
          <p className="mx-auto mt-2 max-w-2xl text-center text-sm text-foreground/90">
            {isAr ? systemMaintenance.ar : systemMaintenance.en}
          </p>
          <p className="mx-auto mt-2 max-w-2xl text-center text-sm text-muted-foreground">
            {isAr ? maintenanceNotIncluded.ar : maintenanceNotIncluded.en}
          </p>
        </div>
      </AnimatedSection>

      <AnimatedSection className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader title={t.pricing.faqTitle} />
          <div className="mx-auto max-w-3xl">
            <Accordion type="single" collapsible className="w-full">
              {pricingFaqs.map((faq, index) => (
                <AccordionItem key={faq.question} value={String(index)}>
                  <AccordionTrigger className="rtl:text-right">
                    {isAr ? faq.questionAr : faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="rtl:text-right">
                    {isAr ? faq.answerAr : faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="pb-24 pt-8 sm:pb-32">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{t.pricing.ctaTitle}</h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
            {t.pricing.ctaDescription}
          </p>
          <Button asChild size="lg" className="mt-8">
            <a
              href={getWhatsAppUrl(t.pricing.generalMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="rtl:flex-row-reverse"
            >
              <MessageCircle className="h-4 w-4" />
              {t.pricing.ctaButton}
            </a>
          </Button>
        </div>
      </AnimatedSection>
    </>
  );
}
