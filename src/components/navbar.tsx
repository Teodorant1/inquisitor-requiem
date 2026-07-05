"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Button } from "~/components/ui/button";
import { CogIcon } from "~/components/icons/cog-icon";
import { ThemeToggle } from "~/components/theme-toggle";
import { AuthNavbarLink } from "~/components/AuthNavbarlink";
export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { href: "#features", label: "Sacred_Rites" },
    { href: "#how-it-works", label: "Doctrine" },
    { href: "#pricing", label: "Tithe" },
    { href: "#testimonials", label: "Testimonium" },
  ];

  const appLinks = [
    { href: "/sanctify", label: "Sanctify" },
    { href: "/tests", label: "Tests" },
    { href: "/analysis", label: "Analysis" },
  ];

  return (
    <nav className="border-border bg-background/80 sticky top-0 right-0 left-0 z-60 border-b backdrop-blur-md">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="group flex items-center gap-3">
            <CogIcon className="text-primary h-8 w-8 transition-transform duration-700 group-hover:rotate-180" />
            <span className="text-foreground mx-2 font-sans text-xl font-bold tracking-widest">
              INQUISITOR
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-muted-foreground hover:text-primary font-mono text-sm tracking-wider uppercase transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <span className="text-border">|</span>
            {appLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-muted-foreground hover:text-accent mx-2 font-mono text-sm tracking-wider uppercase transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex md:items-center md:gap-4">
            <ThemeToggle />
            <Button
              variant="ghost"
              className="font-mono text-sm tracking-wider uppercase"
            >
              Access Terminal
            </Button>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 font-mono text-sm tracking-wider uppercase">
              Begin Sanctification
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="text-foreground md:hidden"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
          <AuthNavbarLink />
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="border-border border-t py-4 md:hidden">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-muted-foreground hover:text-primary font-mono text-sm tracking-wider uppercase transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <div className="border-border mt-2 border-t pt-4">
                <span className="text-muted-foreground/60 mb-2 block font-mono text-xs tracking-wider uppercase">
                  App Sections
                </span>
                {appLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-muted-foreground hover:text-accent block py-2 font-mono text-sm tracking-wider uppercase transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>

              <div className="border-border flex flex-col gap-2 border-t pt-4">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground font-mono text-sm tracking-wider uppercase">
                    Toggle Theme
                  </span>
                  <ThemeToggle />
                </div>
                <Button
                  variant="ghost"
                  className="justify-start font-mono text-sm tracking-wider uppercase"
                >
                  Access Terminal
                </Button>
                <Button className="bg-primary text-primary-foreground font-mono text-sm tracking-wider uppercase">
                  Begin Sanctification
                </Button>
                <AuthNavbarLink />
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
