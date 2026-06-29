import React from 'react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface SectionHeroProps {
  badge?: string;
  title: string;
  description: string;
  primaryCta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
}

export function SectionHero({
  badge,
  title,
  description,
  primaryCta,
  secondaryCta,
}: SectionHeroProps) {
  return (
    <section className="container mx-auto flex flex-col items-center gap-6 py-20 text-center">
      {badge && <Badge variant="secondary">{badge}</Badge>}
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
        {title}
      </h1>
      <p className="max-w-2xl text-muted-foreground">
        {description}
      </p>
      <div className="flex gap-3">
        <Button size="lg" asChild>
          <a href={primaryCta.href}>{primaryCta.label}</a>
        </Button>
        {secondaryCta && (
          <Button variant="outline" size="lg" asChild>
            <a href={secondaryCta.href}>{secondaryCta.label}</a>
          </Button>
        )}
      </div>
    </section>
  );
}