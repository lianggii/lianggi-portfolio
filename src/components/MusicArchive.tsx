import { useState } from "react"
import DiscCascadeCarousel, { type DiscCascadeItem } from "./ui/disc-cascade-carousel"

const recordings: (DiscCascadeItem & { audio: string; cover: string; note: string; video?: string })[] = [
  {
    title: "Niji",
    src: "/music/unplugged-vol-1.webp",
    alt: "Artwork Unplugged Covers Vol. 1",
    label: "",
    labelStyle: "block",
    ink: "#f3ebd9",
    fine: "UNPLUGGED COVERS VOL. 1 · 2024 · CASUAL RECORDING",
    credits: [
      { label: "Collection", value: "Unplugged Covers Vol. 1" },
      { label: "Recorded", value: "2024" },
      { label: "Session", value: "Casual archive" },
    ],
    audio: "/music/niji-cover.mp3",
    cover: "/music/unplugged-vol-1.webp",
    note: "A casual recording from an earlier session.",
  },
  {
    title: "Himawari no Yakusoku",
    src: "/music/unplugged-vol-1.webp",
    alt: "Artwork Unplugged Covers Vol. 1",
    label: "",
    labelStyle: "block",
    ink: "#f3ebd9",
    fine: "UNPLUGGED COVERS VOL. 1 · 2024 · CASUAL RECORDING",
    credits: [
      { label: "Collection", value: "Unplugged Covers Vol. 1" },
      { label: "Recorded", value: "2024" },
      { label: "Session", value: "Casual archive" },
    ],
    audio: "/music/himawari-no-yakusoku-cover.mp3",
    cover: "/music/unplugged-vol-1.webp",
    note: "A casual recording from an earlier session.",
  },
  {
    title: "Januari",
    src: "/music/karaoke-session-vol-1.webp",
    alt: "Artwork Karaoke Session Vol. 1",
    label: "",
    labelStyle: "block",
    ink: "#f5e9df",
    fine: "KARAOKE SESSION VOL. 1 · 2025 · CASUAL RECORDING",
    credits: [
      { label: "Collection", value: "Karaoke Session Vol. 1" },
      { label: "Recorded", value: "2025" },
      { label: "Session", value: "Casual archive" },
    ],
    audio: "/music/januari-cover.mp3",
    cover: "/music/karaoke-session-vol-1.webp",
    note: "A casual recording from an earlier session.",
  },
  {
    title: "Cancer · My Chemical Romance",
    src: "/music/cancer-casual-poster.webp",
    alt: "Artwork for a casual Cancer cover recording",
    label: "",
    labelStyle: "block",
    ink: "#f7f2ec",
    fine: "CASUAL TAKE · VERSE TWO TO THE END · AUDIO FIRST",
    credits: [
      { label: "Artist", value: "My Chemical Romance" },
      { label: "Take", value: "Verse two to the end" },
      { label: "Format", value: "Audio, with optional video" },
    ],
    audio: "/music/cancer-casual.mp3",
    cover: "/music/cancer-casual-poster.webp",
    note: "A casual take, recorded with a simple setup. The audio is the main version; the video is optional.",
    video: "/music/cancer-casual.mp4",
  },
]

const words = {
  en: {
    brand: "LIANG",
    index: "Tracklist",
    nav: "Recording archive",
    previous: "Previous recording",
    following: "Next recording",
    item: "Recording",
    connector: "of",
    hint: "Drag to browse · ← →",
    aria: "Liang's music archive",
    now: "SELECTED RECORDING",
    casual: "CASUAL ARCHIVE",
    current: "A RECENT CASUAL TAKE",
    audio: "Audio recording",
    video: "Watch the video version",
    videoLabel: "VIDEO VERSION",
    next: "A more intentional recording is in progress.",
  },
  id: {
    brand: "LIANG",
    index: "Daftar rekaman",
    nav: "Arsip rekaman",
    previous: "Rekaman sebelumnya",
    following: "Rekaman berikutnya",
    item: "Rekaman",
    connector: "dari",
    hint: "Geser untuk menjelajah · ← →",
    aria: "Arsip musik Liang",
    now: "REKAMAN TERPILIH",
    casual: "ARSIP REKAMAN SANTAI",
    current: "REKAMAN SANTAI TERBARU",
    audio: "Rekaman audio",
    video: "Lihat versi video",
    videoLabel: "VERSI VIDEO",
    next: "Saya sedang menyiapkan rekaman baru dengan proses yang lebih matang.",
  },
}

export default function MusicArchive({ lang = "en" }: { lang?: "en" | "id" }) {
  const [active, setActive] = useState(0)
  const copy = words[lang]
  const selected = recordings[active]
  const isCasualArchive = active < 3
  const description = lang === "id"
    ? (isCasualArchive ? "Rekaman santai dari beberapa sesi sebelumnya." : "Rekaman ini dibuat dengan peralatan sederhana. Audio menjadi versi utama, sementara video hanya tersedia sebagai tambahan.")
    : selected.note
  const items = lang === "id" ? recordings.map((recording) => ({
    ...recording,
    fine: recording.fine?.replace("CASUAL RECORDING", "REKAMAN SANTAI").replace("COLLECTION", "KOLEKSI"),
    credits: recording.credits?.map((credit) => ({
      ...credit,
      label: ({ Collection: "Koleksi", Recorded: "Direkam", Session: "Sesi", Artist: "Artis", Take: "Bagian", Format: "Format" } as Record<string, string>)[credit.label] ?? credit.label,
      value: Array.isArray(credit.value) ? credit.value : credit.value.replace("Casual archive", "Arsip rekaman santai").replace("Audio, with optional video", "Audio, video sebagai tambahan"),
    })),
  })) : recordings

  return (
    <div className="music-archive" data-lang={lang}>
      <DiscCascadeCarousel
        items={items}
        index={active}
        onIndexChange={setActive}
        height="clamp(520px, 68vw, 690px)"
        discSize="clamp(168px, min(34cqw, 35svh), 390px)"
        spacing={0.86}
        rise={0.18}
        depth={0.28}
        yaw={18}
        fan={-8}
        tilt={-4}
        roll={70}
        spin={42}
        sheen={0.28}
        bounce={0.12}
        duration={0.78}
        brand={copy.brand}
        indexLabel={copy.index}
        navLabel={copy.nav}
        previousLabel={copy.previous}
        nextLabel={copy.following}
        itemWord={copy.item}
        itemConnector={copy.connector}
        details
        reviews={false}
        controls
        hint=""
        frame
        footer={
          <section className="music-selected" aria-live="polite" aria-atomic="true" aria-label={copy.now}>
            <img src={selected.cover} alt="" width="60" height="60" />
            <div className="music-selected-copy">
              <p className="field-entry-label">{isCasualArchive ? copy.casual : copy.current}</p>
              <h3>{selected.title}</h3>
              <p>{description}</p>
            </div>
            <div className="music-selected-player">
              <span>{copy.audio}</span>
              <audio key={selected.audio} controls preload="none" src={selected.audio} aria-label={`${copy.audio}: ${selected.title}`}>
                {lang === "id" ? "Peramban Anda tidak mendukung pemutaran audio." : "Your browser does not support audio playback."}
              </audio>
              {selected.video ? (
                <details className="field-video music-video">
                  <summary><strong>{copy.video}</strong><small>{copy.videoLabel}</small><i aria-hidden="true">+</i></summary>
                  <video controls preload="none" poster={selected.cover} src={selected.video}>
                    Your browser does not support video playback.
                  </video>
                </details>
              ) : null}
            </div>
          </section>
        }
        background="color-mix(in srgb, var(--zolt-paper) 94%, var(--zolt-accent) 6%)"
        color="var(--zolt-ink)"
        serif="'Satoshi', ui-sans-serif, system-ui, sans-serif"
        sans="'Satoshi', ui-sans-serif, system-ui, sans-serif"
        display="'Satoshi', ui-sans-serif, system-ui, sans-serif"
        defaultIndex={0}
        ariaLabel={copy.aria}
        className="music-disc-catalogue"
      />
    </div>
  )
}
