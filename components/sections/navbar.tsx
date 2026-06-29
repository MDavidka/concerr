import React from 'react';
import { Button } from "@/components/ui/button";
import Link from "next/link";

interface SectionNavbarProps {
  brand: string;
  links: { label: string; href: string }[];
  auth?: { signInLabel: string; signInHref: string; signUpLabel: string; signUpHref: string };
}

export function SectionNavbar({
  brand,
  links,
  auth,
}: SectionNavbarProps) {
  return (
    <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-14 items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/" className="font-semibold">
            {brand}
          </Link>
          <nav className="hidden md:flex items-center gap-4 text-sm text-muted-foreground">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-foreground">
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
        {auth && (
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" asChild>
              <Link href={auth.signInHref}>{auth.signInLabel}</Link>
            </Button>
            <Button size="sm" asChild>
              <Link href={auth.signUpHref}>{auth.signUpLabel}</Link>
            </Button>
          </div>
        )}
      </div>
    </header>
  );
}