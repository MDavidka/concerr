import React, { type ReactNode } from 'react';
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { SectionNavbar } from "@/components/sections/navbar";
import { SectionFooter } from "@/components/sections/footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "Phone Store",
  description: "Your one-stop shop for the latest smartphones.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={cn(
          "min-h-screen bg-background font-sans antialiased",
          inter.variable
        )}
      >
        <SectionNavbar
          brand="Phone Store"
          links={[
            { label: "Products", href: "/products" },
            { label: "About", href: "/about" },
            { label: "Contact", href: "/contact" },
          ]}
          auth={{ signInLabel: "Sign In", signInHref: "/login", signUpLabel: "Sign Up", signUpHref: "/signup" }}
        />
        {children}
        <SectionFooter
          brand="Phone Store"
          columns={[
            { title: "Shop", links: [{ label: "All Phones", href: "/products" }] },
            { title: "Company", links: [{ label: "About Us", href: "/about" }, { label: "Contact Us", href: "/contact" }] },
            { title: "Legal", links: [{ label: "Privacy Policy", href: "/privacy" }, { label: "Terms of Service", href: "/terms" }] },
          ]}
        />
      </body>
    </html>
  );
}