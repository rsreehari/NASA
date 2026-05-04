"use client"

import Link from "next/link"
import { ArrowUpRight, Twitter, Instagram, Youtube, Facebook, Linkedin } from "lucide-react"
import { NASALogo } from "./nasa-logo"

const footerLinks = [
  {
    title: "Explore",
    links: [
      { label: "Missions", href: "/missions" },
      { label: "News", href: "/news" },
      { label: "Gallery", href: "/gallery" },
      { label: "About NASA", href: "/about" },
    ],
  },
  {
    title: "Topics",
    links: [
      { label: "Humans in Space", href: "/missions?topic=humans" },
      { label: "Moon to Mars", href: "/missions?topic=mars" },
      { label: "Earth Science", href: "/missions?topic=earth" },
      { label: "Aeronautics", href: "/missions?topic=aeronautics" },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "Newsletter", href: "/newsletter" },
      { label: "Contact", href: "/about#contact" },
      { label: "Careers", href: "/about#careers" },
      { label: "Press", href: "/news?type=press" },
    ],
  },
]

const socialLinks = [
  { label: "Twitter", href: "https://twitter.com/nasa", icon: Twitter },
  { label: "Instagram", href: "https://instagram.com/nasa", icon: Instagram },
  { label: "YouTube", href: "https://youtube.com/nasa", icon: Youtube },
  { label: "Facebook", href: "https://facebook.com/nasa", icon: Facebook },
  { label: "LinkedIn", href: "https://linkedin.com/company/nasa", icon: Linkedin },
]

export function Footer() {
  return (
    <footer className="relative bg-card border-t border-border overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </div>

      {/* Main Footer */}
      <div className="relative z-10 max-w-[1800px] mx-auto px-6 lg:px-12 py-20 lg:py-28">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Brand */}
          <div className="col-span-2 md:col-span-4 lg:col-span-2 mb-8 lg:mb-0">
            <Link href="/" className="inline-flex items-center gap-4 mb-8 group">
              <NASALogo className="w-14 h-14 transition-transform group-hover:scale-105" />
              <div className="flex flex-col">
                <span className="text-xl font-bold tracking-[0.15em]">NASA</span>
                <span className="text-[9px] tracking-[0.15em] text-muted-foreground uppercase">
                  National Aeronautics and Space Administration
                </span>
              </div>
            </Link>
            <p className="text-muted-foreground leading-relaxed max-w-sm mb-10">
              NASA explores the unknown in air and space, innovates for the benefit of humanity, 
              and inspires the world through discovery.
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-muted/50 text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-all"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {footerLinks.map((group) => (
            <div key={group.title}>
              <h4 className="text-xs uppercase tracking-[0.2em] text-accent font-semibold mb-6">
                {group.title}
              </h4>
              <ul className="space-y-4">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors inline-block"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="relative z-10 border-t border-border">
        <div className="max-w-[1800px] mx-auto px-6 lg:px-12 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs text-muted-foreground">
              National Aeronautics and Space Administration
            </p>
            <div className="flex items-center gap-8">
              {["Privacy Policy", "Accessibility", "FOIA", "No Fear Act"].map((item) => (
                <a 
                  key={item}
                  href="#" 
                  className="text-xs text-muted-foreground hover:text-foreground transition-colors"
                >
                  {item}
                </a>
              ))}
              <a 
                href="https://nasa.gov" 
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-accent hover:text-accent/80 transition-colors inline-flex items-center gap-1 font-semibold"
              >
                nasa.gov <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
