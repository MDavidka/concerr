import React from 'react';
import { Separator } from "@/components/ui/separator";
import Link from "next/link";

interface SectionFooterProps {
  brand: string;
  columns: {
    title: string;
    links: { label: string; href: string }[];
  }[];
}

export function SectionFooter({
  brand,
  columns,
}: SectionFooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t bg-muted/40">
      <div className="container mx-auto py-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {columns.map((column, index) => (
            <div key={index}>
              <h4 className="text-sm font-semibold mb-3">{column.title}</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {column.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <Link href={link.href} className="hover:text-foreground">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <Separator className="my-6" />
        <p className="text-xs text-muted-foreground text-center">
          © {year} {brand}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}