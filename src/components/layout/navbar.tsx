"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, MessageCircle } from "lucide-react";

import { brand, navLinks } from "@/data/site";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/15 bg-ivory/82 backdrop-blur-xl">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <span className="flex size-11 items-center justify-center rounded-full border border-gold/35 bg-white font-serif text-lg text-brown shadow-sm">
            MA
          </span>
          <span className="leading-tight">
            <span className="block font-serif text-xl text-black">{brand.name}</span>
            <span className="hidden text-[11px] uppercase tracking-[0.22em] text-brown/55 sm:block">
              Weddings Morocco
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm font-medium text-brown/70 transition hover:text-black",
                pathname === link.href && "text-black",
              )}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <Button asChild variant="ghost" size="sm">
            <a href={`https://wa.me/${brand.whatsapp}`} target="_blank" rel="noreferrer">
              <MessageCircle />
              WhatsApp
            </a>
          </Button>
          <Button asChild variant="champagne">
            <Link href="/contact">Demander un devis</Link>
          </Button>
        </div>

        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline" size="icon" className="lg:hidden" aria-label="Ouvrir le menu">
              <Menu />
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogTitle className="font-serif text-2xl text-black">{brand.name}</DialogTitle>
            <DialogDescription className="mt-2 text-sm leading-6 text-brown/65">
              {brand.tagline}
            </DialogDescription>
            <div className="mt-8 grid gap-2">
              {navLinks.map((link) => (
                <DialogClose asChild key={link.href}>
                  <Link
                    href={link.href}
                    className={cn(
                      "rounded-lg px-3 py-3 text-base font-medium text-brown transition hover:bg-white",
                      pathname === link.href && "bg-white text-black",
                    )}
                  >
                    {link.label}
                  </Link>
                </DialogClose>
              ))}
            </div>
            <div className="mt-8 grid gap-3">
              <DialogClose asChild>
                <Button asChild variant="champagne">
                  <Link href="/contact">Demander un devis</Link>
                </Button>
              </DialogClose>
              <Button asChild variant="outline">
                <a href={`https://wa.me/${brand.whatsapp}`} target="_blank" rel="noreferrer">
                  <MessageCircle />
                  WhatsApp
                </a>
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </nav>
    </header>
  );
}
