"use client"

import * as React from "react"

type Lang = "en" | "id"

type Tab = "today" | "tasks" | "notes"

const COPY = {
  en: {
    tabsLabel: "Softly Forward preview tabs",
    tabs: { today: "Today", tasks: "Tasks", notes: "Notes" },
    todayTitle: "Today",
    tasksTitle: "Tasks",
    notesTitle: "Quick note",
    routines: ["Morning stretch", "Read 10 pages", "Deep work block"],
    tasks: ["Plan the day", "Write release notes", "Back up device tree", "Walk outside"],
    done: "done",
    noteLabel: "Note",
    noteDefault: "Check the ginkgo build after the sync.",
    caption: "LIVE DEMO · CLICK TO TRY",
    progressLabel: "Progress",
  },
  id: {
    tabsLabel: "Tab pratinjau Softly Forward",
    tabs: { today: "Hari ini", tasks: "Tugas", notes: "Catatan" },
    todayTitle: "Hari ini",
    tasksTitle: "Tugas",
    notesTitle: "Catatan singkat",
    routines: ["Peregangan pagi", "Baca 10 halaman", "Blok kerja fokus"],
    tasks: ["Rencanakan hari", "Tulis catatan rilis", "Backup device tree", "Jalan kaki sebentar"],
    done: "selesai",
    noteLabel: "Catatan",
    noteDefault: "Cek build ginkgo setelah sync.",
    caption: "DEMO LANGSUNG · COBA KLIK",
    progressLabel: "Progres",
  },
} as const

export default function SoftlyForwardDemo({ lang = "en" }: { lang?: Lang }) {
  const language: Lang = lang === "id" ? "id" : "en"
  const text = COPY[language]
  const [tab, setTab] = React.useState<Tab>("today")
  const [routines, setRoutines] = React.useState<boolean[]>([true, false, false])
  const [tasks, setTasks] = React.useState<boolean[]>([true, false, true, false])
  const [note, setNote] = React.useState<string>(COPY[language].noteDefault)
  const noteId = React.useId()
  const tabs: Tab[] = ["today", "tasks", "notes"]

  const routineDone = routines.filter(Boolean).length
  const taskDone = tasks.filter(Boolean).length

  const toggle = (setter: React.Dispatch<React.SetStateAction<boolean[]>>, index: number) => {
    setter((current) => current.map((value, i) => (i === index ? !value : value)))
  }

  return (
    <div className="dev-app-visual sf-demo">
      <div className="dev-app-window sf-window">
        <div className="dev-app-top"><i /><i /><i /><span>SOFTLY FORWARD</span></div>
        <div className="sf-tabs" role="tablist" aria-label={text.tabsLabel}>
          {tabs.map((item) => (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={tab === item}
              tabIndex={tab === item ? 0 : -1}
              className={tab === item ? "is-active" : ""}
              onClick={() => setTab(item)}
            >
              {text.tabs[item]}
            </button>
          ))}
        </div>

        {tab === "today" && (
          <div className="sf-pane" role="tabpanel">
            <strong className="sf-pane-title">{text.todayTitle}</strong>
            <ul className="sf-list">
              {text.routines.map((label, index) => (
                <li key={label}>
                  <label className="sf-check">
                    <input type="checkbox" checked={routines[index]} onChange={() => toggle(setRoutines, index)} />
                    <span>{label}</span>
                  </label>
                </li>
              ))}
            </ul>
            <div className="dev-app-progress" aria-label={text.progressLabel}>
              <i style={{ width: `${(routineDone / routines.length) * 100}%` }} />
            </div>
            <small className="sf-count">{routineDone}/{routines.length} {text.done}</small>
          </div>
        )}

        {tab === "tasks" && (
          <div className="sf-pane" role="tabpanel">
            <strong className="sf-pane-title">{text.tasksTitle}</strong>
            <ul className="sf-list">
              {text.tasks.map((label, index) => (
                <li key={label}>
                  <label className="sf-check">
                    <input type="checkbox" checked={tasks[index]} onChange={() => toggle(setTasks, index)} />
                    <span>{label}</span>
                  </label>
                </li>
              ))}
            </ul>
            <div className="dev-app-progress" aria-label={text.progressLabel}>
              <i style={{ width: `${(taskDone / tasks.length) * 100}%` }} />
            </div>
            <small className="sf-count">{taskDone}/{tasks.length} {text.done}</small>
          </div>
        )}

        {tab === "notes" && (
          <div className="sf-pane" role="tabpanel">
            <label className="sf-pane-title" htmlFor={noteId}>{text.notesTitle}</label>
            <textarea
              id={noteId}
              className="sf-notes"
              rows={3}
              value={note}
              onChange={(event) => setNote(event.target.value)}
            />
          </div>
        )}
      </div>
      <span className="dev-app-caption">{text.caption}</span>
    </div>
  )
}
