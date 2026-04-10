"use client"

import Link from "next/link"
import Image from "next/image"
import { Menu, X, MessageCircle, ChevronRight } from "lucide-react"
import { useEffect, useState } from "react"
import { BRAND_LOGO_URL } from "@/components/estou-em-dia/brand-logo"
import { landingNavLinks } from "@/lib/landing-nav-links"
import { cn } from "@/lib/utils"

const links = landingNavLinks

const WA = "https://wa.me/5512991435465"

const SECTION_IDS = links.map((l) => l.href.slice(1))
const HEADER_OFFSET_PX = 96

function getActiveSectionId(): string {
  const y = window.scrollY
  let current = SECTION_IDS[0]
  for (const id of SECTION_IDS) {
    const el = document.getElementById(id)
    if (!el) continue
    const top = el.getBoundingClientRect().top + window.scrollY
    if (y + HEADER_OFFSET_PX >= top) {
      current = id
    }
  }
  return current
}

export function HeroNav() {
  const [open, setOpen] = useState(false)
  const [activeId, setActiveId] = useState<string>(SECTION_IDS[0])

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  useEffect(() => {
    const sync = () => {
      setActiveId((prev) => {
        const next = getActiveSectionId()
        return prev === next ? prev : next
      })
    }
    sync()
    window.addEventListener("scroll", sync, { passive: true })
    window.addEventListener("resize", sync)
    window.addEventListener("hashchange", sync)
    return () => {
      window.removeEventListener("scroll", sync)
      window.removeEventListener("resize", sync)
      window.removeEventListener("hashchange", sync)
    }
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50 w-full max-w-[100vw] overflow-x-hidden border-b border-white/15 bg-[#1a46e3] pt-[env(safe-area-inset-top,0px)] shadow-sm shadow-black/15">
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden bg-[radial-gradient(ellipse_90%_70%_at_100%_-20%,rgba(255,255,255,0.28),transparent_55%),radial-gradient(ellipse_80%_55%_at_0%_110%,rgba(255,255,255,0.2),transparent_50%)]"
        aria-hidden
      />
      <div className="relative z-10 mx-auto flex h-14 w-full max-w-[1200px] items-center justify-between gap-3 px-4 sm:h-16 sm:gap-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="shrink-0 py-1 opacity-95 transition-opacity hover:opacity-100"
          onClick={() => setOpen(false)}
        >
          <span className="sr-only">Estou em Dia — início</span>
          <Image
            src={BRAND_LOGO_URL}
            alt=""
            width={200}
            height={80}
            className="h-9 w-auto object-contain object-left sm:h-10"
            priority
          />
        </Link>

        <nav className="hidden flex-1 justify-center md:flex" aria-label="Principal">
          <ul className="flex flex-wrap items-center justify-center gap-x-1 lg:gap-x-2">
            {links.map((item) => {
              const id = item.href.slice(1)
              const isActive = activeId === id
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? "true" : undefined}
                    className={cn(
                      "block rounded-md px-3 py-2 text-sm transition-colors lg:px-3.5",
                      isActive
                        ? "font-medium text-white"
                        : "text-white/75 hover:text-white",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-2 md:gap-3">
          <a
            href={WA}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-lg bg-[#4ADE80] px-4 py-2 text-sm font-medium text-slate-950 transition-colors hover:bg-[#3fcd70] md:inline-flex"
          >
            <MessageCircle className="size-4" strokeWidth={2} />
            <span className="hidden sm:inline">Fale no WhatsApp</span>
            <span className="sm:hidden">WhatsApp</span>
          </a>

          <button
            type="button"
            className="inline-flex size-11 min-h-[44px] min-w-[44px] touch-manipulation items-center justify-center rounded-lg text-white/80 transition-colors hover:bg-white/10 hover:text-white md:hidden"
            aria-expanded={open}
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" strokeWidth={1.75} /> : <Menu className="size-5" strokeWidth={1.75} />}
          </button>
        </div>
      </div>

      {open ? (
        <>
          <button
            type="button"
            className="animate-nav-mobile-overlay fixed inset-0 z-40 bg-[#050b24]/60 backdrop-blur-[3px] md:hidden"
            aria-label="Fechar menu"
            onClick={() => setOpen(false)}
          />
          <div
            className="animate-nav-mobile-sheet fixed inset-x-0 bottom-0 z-[45] flex max-h-[min(92dvh,92svh)] flex-col overflow-hidden rounded-t-[1.75rem] border border-white/20 border-b-0 bg-[#1a46e3] shadow-[0_-24px_48px_-12px_rgba(0,0,0,0.45)] md:hidden top-[calc(3.5rem+env(safe-area-inset-top,0px))] sm:top-[calc(4rem+env(safe-area-inset-top,0px))]"
            role="dialog"
            aria-modal="true"
            aria-label="Menu de navegação"
          >
            <div
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_85%_55%_at_100%_0%,rgba(255,255,255,0.22),transparent_50%),radial-gradient(ellipse_70%_45%_at_0%_100%,rgba(255,255,255,0.12),transparent_48%)]"
              aria-hidden
            />
            <div className="relative flex shrink-0 flex-col items-center pt-3 pb-1">
              <span
                className="mb-3 h-1 w-11 rounded-full bg-white/35 shadow-sm"
                aria-hidden
              />
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-white/45">
                Navegue
              </p>
            </div>

            <nav
              className="relative mx-auto flex min-h-0 w-full max-w-lg flex-1 flex-col overflow-y-auto overscroll-contain px-3 pb-2"
              aria-label="Principal mobile"
            >
              <ul className="flex flex-col gap-1.5 pb-3">
                {links.map((item) => {
                  const id = item.href.slice(1)
                  const isActive = activeId === id
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={isActive ? "true" : undefined}
                        className={cn(
                          "flex min-h-[52px] items-center justify-between gap-3 rounded-2xl px-4 py-3.5 text-[17px] font-medium tracking-tight transition-colors touch-manipulation active:scale-[0.99] active:bg-white/10",
                          isActive
                            ? "bg-white/[0.18] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] ring-1 ring-white/25"
                            : "text-white/90 hover:bg-white/10 hover:text-white",
                        )}
                        onClick={() => setOpen(false)}
                      >
                        <span>{item.label}</span>
                        <ChevronRight
                          className={cn(
                            "size-5 shrink-0 opacity-40 transition-opacity",
                            isActive && "opacity-90",
                          )}
                          strokeWidth={2}
                          aria-hidden
                        />
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </nav>

            <div className="relative shrink-0 border-t border-white/15 bg-[#152d9e]/80 px-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-4 backdrop-blur-md">
              <a
                href={WA}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-2xl bg-[#4ADE80] px-4 py-3.5 text-base font-semibold text-[#052e16] shadow-[0_8px_28px_-6px_rgba(74,222,128,0.55)] transition-transform touch-manipulation hover:bg-[#3fcd70] active:scale-[0.98] active:bg-[#35bc62]"
              >
                <MessageCircle className="size-5" strokeWidth={2.25} />
                Fale no WhatsApp
              </a>
              <p className="mt-3 text-center text-[12px] leading-snug text-white/45">
                Atendimento rápido · Seg a sex, horário comercial
              </p>
            </div>
          </div>
        </>
      ) : null}
    </header>
  )
}
