"use client"

import * as React from "react"

type Lang = "en" | "id"

type Release = {
  id: string
  rom: string
  version: string
  android: string
  date: { en: string; id: string }
  status: { en: string; id: string }
  image: string
  alt: string
  href?: string
  notes: { en: string[]; id: string[] }
}

const RELEASES: Release[] = [
  {
    id: "blissroms",
    rom: "BlissROMs",
    version: "20.2 Xylobium",
    android: "Android 17",
    date: { en: "22 Dec 2026", id: "22 Des 2026" },
    status: { en: "Unofficial · released", id: "Tidak resmi · rilis" },
    image: "/images/roms/blissroms-xylobium-20.2.webp",
    alt: "BlissROMs 20.2 Xylobium for ginkgo",
    href: "https://t.me/lianggiiboot/58",
    notes: {
      en: ["Non-dynamic partitions", "Lunaris Dolby included", "Leica Camera 5.0 + Xiaomi Bokeh/Document", "RUAS Kernel · BakaSU / KernelSU Next variants"],
      id: ["Partisi non-dinamis", "Lunaris Dolby disertakan", "Leica Camera 5.0 + Xiaomi Bokeh/Document", "Kernel RUAS · varian BakaSU / KernelSU Next"],
    },
  },
  {
    id: "lightningos",
    rom: "LightningOS",
    version: "1.1",
    android: "Android 17",
    date: { en: "05 Dec 2026", id: "5 Des 2026" },
    status: { en: "Unofficial · released", id: "Tidak resmi · rilis" },
    image: "/images/roms/lightningos-android-17.webp",
    alt: "LightningOS 1.1 for ginkgo",
    href: "https://t.me/lianggiiboot/29",
    notes: {
      en: ["Non-dynamic partitions", "Lunaris Dolby included", "Floppy Kernel included", "Clean flash recommended"],
      id: ["Partisi non-dinamis", "Lunaris Dolby disertakan", "Floppy Kernel disertakan", "Disarankan clean flash"],
    },
  },
  {
    id: "mistos",
    rom: "MistOS",
    version: "5.2 Stable",
    android: "Android 17",
    date: { en: "30 Nov 2026", id: "30 Nov 2026" },
    status: { en: "Unofficial · released", id: "Tidak resmi · rilis" },
    image: "/images/roms/mistos-5-2-android-17.webp",
    alt: "MistOS 5.2 Stable for ginkgo",
    href: "https://t.me/lianggiiboot/15",
    notes: {
      en: ["Non-dynamic partitions", "GApps and Vanilla builds", "Lunaris Dolby included", "Clean flash recommended"],
      id: ["Partisi non-dinamis", "Build GApps dan Vanilla", "Lunaris Dolby disertakan", "Disarankan clean flash"],
    },
  },
  {
    id: "penguinos",
    rom: "PenguinOS",
    version: "Celerity 17.1",
    android: "Android 17",
    date: { en: "In progress", id: "Dalam pengerjaan" },
    status: { en: "Building · no public release", id: "Sedang dibangun · belum rilis" },
    image: "",
    alt: "PenguinOS Celerity 17.1, build in progress",
    notes: {
      en: ["Vanilla build in progress for ginkgo", "Source and device-tree work", "No public release yet"],
      id: ["Build vanilla sedang dikerjakan untuk ginkgo", "Pengerjaan source dan device tree", "Belum ada rilis publik"],
    },
  },
]

const COPY = {
  en: {
    aria: "ROM release deck",
    hint: "Drag, swipe, or use ← → · click the front card to open",
    prev: "Previous release",
    next: "Next release",
    close: "Close preview",
    open: "View Telegram post",
    details: "Release notes",
    flash: ["Recovery", "Wipe", "Flash", "Boot"],
    flashLabel: "Flashing preview",
    counter: (index: number, total: number) => `${String(index + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`,
    dot: (name: string) => `Show ${name}`,
  },
  id: {
    aria: "Dek rilis ROM",
    hint: "Geser, swipe, atau pakai ← → · klik kartu depan untuk membuka",
    prev: "Rilis sebelumnya",
    next: "Rilis berikutnya",
    close: "Tutup pratinjau",
    open: "Lihat post Telegram",
    details: "Catatan rilis",
    flash: ["Recovery", "Wipe", "Flash", "Boot"],
    flashLabel: "Animasi flash",
    counter: (index: number, total: number) => `${String(index + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`,
    dot: (name: string) => `Tampilkan ${name}`,
  },
} as const

export default function BuildDeck({ lang = "en" }: { lang?: Lang }) {
  const language: Lang = lang === "id" ? "id" : "en"
  const text = COPY[language]
  const [active, setActive] = React.useState(0)
  const [open, setOpen] = React.useState<number | null>(null)
  const [flashing, setFlashing] = React.useState(false)
  const dialogRef = React.useRef<HTMLDialogElement | null>(null)
  const stageRef = React.useRef<HTMLDivElement | null>(null)
  const dragRef = React.useRef<{ startX: number; dx: number } | null>(null)
  const suppressClickRef = React.useRef(false)
  const titleId = React.useId()

  const total = RELEASES.length

  const move = React.useCallback((delta: number) => {
    setActive((current) => (current + delta + total) % total)
  }, [total])

  const openRelease = React.useCallback((index: number) => {
    setOpen(index)
  }, [])

  const closeDialog = React.useCallback(() => {
    setOpen(null)
  }, [])

  React.useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog || open === null) return
    if (!dialog.open) dialog.showModal()
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    if (reduce) {
      setFlashing(false)
      return
    }
    setFlashing(true)
    const timer = window.setTimeout(() => setFlashing(false), 1500)
    return () => window.clearTimeout(timer)
  }, [open])

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return
    dragRef.current = { startX: event.clientX, dx: 0 }
    const onMove = (moveEvent: PointerEvent) => {
      const drag = dragRef.current
      if (!drag) return
      drag.dx = moveEvent.clientX - drag.startX
      if (Math.abs(drag.dx) > 8) suppressClickRef.current = true
      const clamped = Math.max(-90, Math.min(90, drag.dx))
      stageRef.current?.style.setProperty("--deck-drag", `${clamped}px`)
    }
    const onUp = () => {
      window.removeEventListener("pointermove", onMove)
      window.removeEventListener("pointerup", onUp)
      window.removeEventListener("pointercancel", onUp)
      const drag = dragRef.current
      dragRef.current = null
      stageRef.current?.style.setProperty("--deck-drag", "0px")
      if (!drag) return
      if (Math.abs(drag.dx) > 36) move(drag.dx < 0 ? 1 : -1)
      if (Math.abs(drag.dx) > 8) {
        window.setTimeout(() => { suppressClickRef.current = false }, 0)
      }
    }
    window.addEventListener("pointermove", onMove)
    window.addEventListener("pointerup", onUp)
    window.addEventListener("pointercancel", onUp)
  }

  const onCardClick = (index: number) => {
    if (suppressClickRef.current) {
      suppressClickRef.current = false
      return
    }
    if (index === active) openRelease(index)
    else setActive(index)
  }

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault()
      move(-1)
    } else if (event.key === "ArrowRight") {
      event.preventDefault()
      move(1)
    } else if (event.key === "Home") {
      event.preventDefault()
      setActive(0)
    } else if (event.key === "End") {
      event.preventDefault()
      setActive(total - 1)
    }
  }

  const onDialogClick = (event: React.MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) closeDialog()
  }

  const release = open !== null ? RELEASES[open] : null

  return (
    <div className="build-deck">
      <div
        className="build-deck-stage"
        ref={stageRef}
        role="region"
        aria-roledescription="carousel"
        aria-label={text.aria}
        tabIndex={0}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
      >
        {RELEASES.map((item, index) => {
          let offset = index - active
          if (offset > total / 2) offset -= total
          if (offset < -total / 2) offset += total
          const isActive = offset === 0
          const tx = isActive ? 0 : offset < 0 ? -46 : 46
          const rot = isActive ? 0 : offset < 0 ? -7 : 7
          const scale = isActive ? 1 : Math.abs(offset) === 1 ? 0.84 : 0.68
          const opacity = isActive ? 1 : Math.abs(offset) === 1 ? 0.72 : 0
          const style: React.CSSProperties = {
            transform: `translate(-50%, -50%) translateX(${tx}%) rotate(${rot}deg) scale(${scale})`,
            opacity,
            zIndex: isActive ? 3 : Math.abs(offset) === 1 ? 2 : 1,
            pointerEvents: Math.abs(offset) <= 1 ? "auto" : "none",
          }
          return (
            <button
              key={item.id}
              type="button"
              className={`build-card${isActive ? " is-active" : ""}${item.image ? "" : " build-card--soon"}`}
              style={style}
              onClick={() => onCardClick(index)}
              aria-label={`${item.rom} ${item.version} — ${item.status[language]}`}
              aria-current={isActive ? "true" : undefined}
              tabIndex={isActive ? 0 : -1}
              draggable={false}
            >
              {item.image ? (
                <img src={item.image} alt={item.alt} loading="lazy" draggable={false} />
              ) : (
                <span className="build-card-fallback" aria-hidden="true">
                  <b>PenguinOS</b>
                  <small>Celerity 17.1</small>
                </span>
              )}
              <span className="build-card-veil" aria-hidden="true" />
              <span className="build-card-index" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <span className="build-card-pill">{item.status[language]}</span>
              <span className="build-card-meta">
                <small>{item.version} · {item.android}</small>
                <strong>{item.rom}</strong>
              </span>
            </button>
          )
        })}
      </div>

      <div className="build-deck-bar">
        <span className="build-deck-counter">{text.counter(active, total)}</span>
        <div className="build-deck-dots" role="group" aria-label={text.aria}>
          {RELEASES.map((item, index) => (
            <button
              key={item.id}
              type="button"
              className={index === active ? "is-active" : ""}
              onClick={() => setActive(index)}
              aria-label={text.dot(item.rom)}
              aria-current={index === active ? "true" : undefined}
            />
          ))}
        </div>
        <span className="build-deck-hint">{text.hint}</span>
      </div>

      <dialog
        ref={dialogRef}
        className="build-dialog"
        aria-labelledby={titleId}
        onClick={onDialogClick}
        onClose={() => { setOpen(null); setFlashing(false) }}
      >
        {release && (
          <div className="build-dialog-panel" onClick={(event) => event.stopPropagation()}>
            <button type="button" className="build-dialog-close" onClick={closeDialog} aria-label={text.close}>×</button>
            <div className="build-dialog-media">
              {release.image ? (
                <img src={release.image} alt={release.alt} />
              ) : (
                <span className="build-card-fallback" aria-hidden="true">
                  <b>PenguinOS</b>
                  <small>Celerity 17.1</small>
                </span>
              )}
              <div className={`build-flash${flashing ? " is-on" : ""}`} aria-hidden="true">
                <div className="build-flash-inner" data-label={text.flashLabel}>
                  <ol className="build-flash-steps">
                    {text.flash.map((step, index) => (
                      <li key={step} style={{ animationDelay: `${index * 0.32}s` }}>{step}</li>
                    ))}
                  </ol>
                  <span className="build-flash-bar"><i /></span>
                </div>
              </div>
            </div>
            <div className="build-dialog-copy">
              <p className="field-entry-label">{release.rom} · {release.android}</p>
              <h3 id={titleId}>{release.rom} {release.version}</h3>
              <p className="build-dialog-meta">{release.status[language]} · {release.date[language]}</p>
              <p className="build-dialog-notes-label">{text.details}</p>
              <ul className="build-dialog-notes">
                {release.notes[language].map((note) => <li key={note}>{note}</li>)}
              </ul>
              {release.href && (
                <a className="build-dialog-link" href={release.href} target="_blank" rel="noreferrer">
                  {text.open}<span aria-hidden="true">↗</span>
                </a>
              )}
            </div>
          </div>
        )}
      </dialog>
    </div>
  )
}
