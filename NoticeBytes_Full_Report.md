# NoticeBytes — Full Project Report

## 1. Title of Project

**NoticeBytes: A Smart Digital Notice Board and Student Academic Task Portal Using HTML5, CSS3, and JavaScript**

---

## 2. Introduction

Timely academic communication is essential for undergraduate students to stay updated on practical viva schedules, examination form deadlines, workshops, and placement orientations. In many colleges, important circulars are still distributed across physical corridor notice boards and busy group chats, where critical updates are frequently missed or buried beneath informal messages.

**NoticeBytes** is a modern, lightweight, client-side digital notice board built with pure **HTML5**, **CSS3**, and **Vanilla JavaScript (ES6+)** using browser **`localStorage`**. Inspired by campus communication needs and designed with a live aurora glassmorphism interface, NoticeBytes allows students to join campus boards using room codes, filter and sort circulars in real time, RSVP directly to notices, convert announcements into personal deadline tasks, customize themes and accent palettes, and export backups—all without requiring a backend server or active internet connection.

---

## 3. Problem Statement

Current college notice-sharing practices create several recurring gaps for students:

- **Scattered Announcements:** Circulars are spread across physical boards, emails, and messaging threads with no single organized hub.
- **No Department Filtering:** Students must manually scan unrelated notices to find updates relevant to their own course or exam schedule.
- **No Priority Visibility:** Urgent examination deadlines look identical to general announcements and are easily overlooked.
- **Missing Action Tracking:** Static notices do not allow students to confirm participation (**RSVP / Join**) or convert deadlines into personal checklist tasks.
- **Poor Mobile Readability:** Paper photos and fixed-width PDFs require constant zooming on smartphones and lack accessibility support.
- **No Personalization or Offline Backup:** Traditional boards lack dark mode, live status cues, instant search, or downloadable offline backups.

---

## 4. Objective

The main objectives of **NoticeBytes** are to:

- **Centralized Digital Board:** Present academic circulars across **BCA**, **BBA**, **BBA TT**, **BTECH**, **BARCH**, **BPHARMACY**, **BSC**, **Exam Cell**, and **Placements** in one unified browser portal.
- **Room-Based Joining:** Enable students to join named campus boards (`NB-MAIN`, `NB-BCA26`, `NB-EXAM`, or custom codes) with their name and optional Roll/USN.
- **Live RSVP & Engagement:** Let students click **Join / Joined** on individual notices with **seat capacity bars** (`count/cap`), attendee chips, **Notice Details modal**, **Seats Almost Full** sorting, and **Most Joined** / **Pinned & Newest** / **Oldest First** / **A–Z** modes.
- **Board Members Roster:** Track joined students (`nb_members`) with an interactive **Members** modal, initials avatars, room filter tabs (`All`, `NB-MAIN`, `NB-BCA26`, `NB-EXAM`), and role badges (`CR`, `Coordinator`, `Member`).
- **Live Analytics & By Dept Pulse:** Display a single minimal summary strip (**Notices**, **Joined**, clickable **Members**, **Open Tasks**, avatar stack, and copyable board code) plus a clickable **By Dept** bar chart in the sidebar.
- **Real-Time Filtering & Search:** Provide a single-row scrollable strip of clean department pills (**Pinned** and **Joined** included), 5-mode sorting, and live search across title, venue, host, and description.
- **Integrated Task Management:** Convert any notice directly into a department-tagged checklist task with duplicate prevention, due dates, local-timezone overdue alerts, **Clear**, and a live completion progress bar.
- **Minimal Responsive UI:** Deliver an airy aurora glassmorphism design using progressive disclosure (compact cards with `Join` and `Details →`; full description, attendee chips, and secondary actions inside the **Details** modal) across **Light/Dark** themes and four accent palettes.
- **Offline Data Persistence:** Save notices, tasks, members, board profile, and theme preferences securely in `localStorage` with **JSON**, **CSV**, and **Reset** controls.
- **Minimal Clean Codebase:** Achieve all features in a clean, zero-dependency codebase (**706 total lines**).

---

## 5. Scope of the Project

The scope defines the active boundaries of **NoticeBytes Version 1.0**:

- **Architecture** = Client-side web application running entirely in the browser with zero server installation or database daemon
- **Active Modules** = Full Notice CRUD (**Publish**, **Edit**, **Details**, **Pin/Unpin**, **Copy**, **Delete**), **Join Board** modal with room codes & live **Members Roster** modal, per-notice **Join/RSVP** with thin seat bars & attendee chips, minimal **Summary Strip** & **By Dept** chart, **My Tasks** checklist with `%` bar & **Clear**, theme & accent switcher, **CSV**, **JSON**, and **Reset**
- **Departments Covered** = **BCA**, **BBA**, **BBA TT**, **BTECH**, **BARCH**, **BPHARMACY**, **BSC**, **Exam Cell**, and **Placements**
- **Offline Reliability** = 100% offline execution using local assets (`index.html`, `style.css`, `script.js`, `icon.png`) and browser storage
- **Security Hygiene** = Safe DOM text assignment (`.textContent`) to prevent **XSS**, plus `try...catch` wrappers for `localStorage` quota safety
- **Current Exclusions** = Multi-device cloud sync, server-side password login, faculty **RBAC**, PDF attachments, and automated email/SMS alerts (reserved for future semesters)

---

## 6. Tools and Technologies

- **Markup Language** = **HTML5** — semantic structure (`<header>`, `<nav>`, `<main>`, `<section>`, `<aside>`, `<footer>`), native `<dialog>` Join modal, `<form>` controls, and ARIA attributes (`aria-live`, `aria-expanded`, `role`)
- **Styling** = **CSS3** — custom properties (`:root` variables) for **Light/Dark** themes and 4 palettes, **Glassmorphism** (`backdrop-filter: blur(20px) saturate(165%)`), drifting **Aurora Mesh** keyframes, **CSS Grid** & **Flexbox** responsive layouts, and `color-scheme: dark`
- **Scripting** = **JavaScript (ES6+)** — DOM builder helper (`el`), auto-migration normalizer (`norm`), event delegation, live `filter()`/`sort()` pipelines, local-date helper (`localISO`), clock/greeting (`setInterval`), Clipboard API, `Blob` JSON & CSV downloads, and toast notifications
- **Client Storage** = **Web Storage API (`localStorage`)** — 6 structured keys (`nb_notices`, `nb_tasks`, `nb_members`, `nb_theme`, `nb_pal`, `nb_user`), up to ~5 MiB per origin
- **Icon Asset** = **Python (Pillow)** — converted, corner-masked, and optimized the `256×256` RGBA transparent rounded-square brand icon (`icon.png`)
- **Editor & Debugging** = **Visual Studio Code** and **Chrome DevTools** — editing, syntax checks, responsive viewport testing, and `localStorage` inspection
- **Deployment (Optional)** = **Git** with **GitHub Pages** or **Netlify** for free static HTTPS hosting

---

## 7. Flow Chart

```mermaid
flowchart TD
    Start(["Start: Open index.html"]) --> Hydrate["Load Theme, Palette, User, Notices & Tasks from localStorage"]
    Hydrate --> Fallback{"Data Exists?"}
    Fallback -- No --> Seed["Load Starter BCA Notices & Tasks"]
    Fallback -- Yes --> Render
    Seed --> Render[/"Render Glass HUD, Notices Grid & Task Sidebar"/]
    Render --> Action{"User Action?"}

    Action -- "Join Board" --> Modal["Open Join Dialog (Name, USN, Board Code)"]
    Modal --> ValidJoin{"Name & Code<br/>Valid?"}
    ValidJoin -- No --> ErrJoin[/"Show Inline Error"/]
    ErrJoin --> Modal
    ValidJoin -- Yes --> SaveUser["Save nb_user & nb_members, Update Roster"]
    SaveUser --> Toast

    Action -- "Publish Notice" --> Form["Open Notice Form"]
    Form --> ValidNotice{"Title & Date<br/>Valid?"}
    ValidNotice -- No --> ErrNotice[/"Show Inline Error"/]
    ErrNotice --> Form
    ValidNotice -- Yes --> SaveNotice["Prepend Notice & Save nb_notices"]
    SaveNotice --> Toast

    Action -- "Filter / Search / Sort" --> Query["Filter by Dept/Pinned/Joined & Keyword, Sort"]
    Query --> Render

    Action -- "Pin / Join RSVP / Delete / Copy" --> Mutate["Update Notice State & Save nb_notices"]
    Mutate --> Toast

    Action -- "+ Task / Add Task / Toggle" --> TaskOp["Update Checklist, Progress % & Save nb_tasks"]
    TaskOp --> Toast

    Action -- "Theme / Palette / Export" --> Pref["Apply CSS Variables or Download JSON Backup"]
    Pref --> Toast

    Toast[/"Show Glass Toast & Re-render UI"/] --> Render
    Action -- "Close Browser" --> End(["End"])
```

- **Start & Hydration:** Loads saved theme, palette, board profile, notices, and tasks from `localStorage`, seeding realistic BCA starter data on first visit.
- **Validation Branches:** Both **Join Board** and **Publish Notice** validate required fields inline without reloading the page.
- **Reactive Updates:** Filtering, searching, sorting, RSVP toggles, pinning, and task updates recalculate live header counters and the task completion percentage bar instantly.
- **Feedback Loop:** Every key action triggers a brief glassmorphic toast notification and commits changes inside quota-safe `try...catch` storage helpers.

---

## 8. System Requirements

### Hardware Requirements

- **Processor** = Any dual-core CPU (recommended: Intel Core i5 / AMD Ryzen 5 or equivalent)
- **RAM** = Minimum **4 GB** (recommended: **8 GB**)
- **Storage Space** = Under **1 MB** for the flat folder (`index.html`, `style.css`, `script.js`, `icon.png`)
- **Display** = Laptop/desktop monitor for development; smartphone viewport for responsive testing
- **Network** = Optional (**100% offline** locally; internet only for optional online hosting)

### Software Requirements

- **Operating System** = Platform-independent (**Windows 10/11**, **macOS**, **Linux**, **Android**, or **iOS**)
- **Web Browser** = Modern browser (**Google Chrome**, **Microsoft Edge**, **Mozilla Firefox**, or **Safari**) with JavaScript and `localStorage` enabled
- **Code Editor** = **Visual Studio Code** or any plain-text editor
- **Backend / Database** = None required (pure client-side app)

### Functional Requirements

- **Board Joining & Roster** = Student name, Roll/USN, department, and board code (`NB-MAIN`, `NB-BCA26`, `NB-EXAM`, or custom); auto-updates live **Members Roster** modal (`nb_members`) with room tabs and role badges
- **Notice Management** = Full CRUD (**Publish**, **Edit**, **View Details**, **Delete**); department, priority (`High`/`Normal`), date, time, venue, poster, max seat capacity, **Pin/Unpin**, **Join/RSVP**, **Copy**, and **+ Task** conversion
- **Analytics & Pulse** = Single minimal summary strip (**Notices**, **Joined**, clickable **Members**, **Open Tasks**, avatar stack, copyable room code) plus clickable **By Dept** bar chart
- **Discovery Controls** = Single-row department/`Pinned`/`Joined` pills, live search (title/dept/description/venue/host), and 5-mode sorting (incl. **Almost Full**)
- **Task Checklist** = Add tasks with optional due dates & dept tags, toggle complete/incomplete, filter (`All`/`Open`/`Done`), **Clear**, local-timezone **Overdue** highlight, and `%` progress bar
- **Backup & Personalization** = **Light/Dark** icon toggle, **4 accent palettes**, **CSV**, **JSON**, and **Reset**

### Non-Functional Requirements

- **Responsiveness** = Desktop (`≥ 1020px`), tablet (`≥ 680px`), and mobile (`< 680px`) with zero horizontal overflow
- **Security** = XSS-safe `.textContent` rendering and `try...catch` `localStorage` error handling
- **Performance** = **706-line** codebase delivering instant client-side interactions and CSS-only animations
- **Accessibility** = Semantic HTML5 landmarks, keyboard-friendly `<dialog>`, `aria-label` attributes, and high-contrast Light/Dark themes

---

## 9. Website / Page Design

- **Folder Structure** = Flat single directory (`NoticeBytes/`) containing `index.html`, `style.css`, `script.js`, and `icon.png`
- **Design Style** = **Aurora Glassmorphism** — 3 drifting radial gradient orbs behind frosted panels (`backdrop-filter: blur(20px) saturate(165%)`) with subtle inner top-edge highlights and layered shadows
- **Themes** = Light Mode (`#f1f5fe` pearl-indigo) and Dark Mode (`#060914` deep midnight)
- **Accent Palettes** = **Indigo–Cyan**, **Violet–Rose**, **Emerald–Teal**, and **Amber–Coral** (live switchable)
- **Status Colors** = Coral (`#f43f5e`) for pinned/urgent states; Emerald (`#10b981`) for live/joined indicators
- **Border Radius** = `18px–20px` (cards/modal), `11px–12px` (inputs/buttons), `9px` (micro-actions), and `999px` (pills/badges)
- **Minimal Navigation & Summary** = Clean navbar (`NoticeBytes` wordmark, accent dots, `Members`, `Join Board`, icon theme toggle, `+ Notice`) above one compact summary strip (`Notices`, `Joined`, `Members`, `Open Tasks`, overlapping avatar stack, copyable board code chip)
- **Progressive Disclosure Cards** = Notice cards stay calm and scannable (dept/pin/date, title, time & venue line, thin `4px` occupancy bar, `Join` + `Details →`); full description, poster, attendee chips, and secondary actions (`+ Task`, `Pin`, `Copy`, `Edit`, `Delete`) live inside the **Details** modal
- **Responsive Grid** = Mobile (`< 680px`): 1 column; Tablet (`≥ 680px`): 2-column notice grid; Desktop (`≥ 1020px`): 2-column notice grid + sticky **My Tasks** & **By Dept** sidebar

---

## 10. Implementation

NoticeBytes enforces clean separation of concerns across **706 total lines**:

- **`index.html`** = **185 lines** (minimal semantic markup, summary strip, single-row filters, and 3 native `<dialog>` modals)
- **`style.css`** = **167 lines** (theme tokens, aurora glassmorphism, thin seat bars, avatars, and responsive grid)
- **`script.js`** = **354 lines** (state, normalizer, DOM rendering, roster, RSVP, edit/view, analytics, tasks, and exports)
- **`icon.png`** = **`256×256` PNG** (transparent rounded-square brand icon)
- **Total Codebase** = **706 lines** (zero external libraries)

Key modules inside `script.js`:

- **Safe DOM Factory (`el`)** = Builds notice cards, KPIs, badges, roster rows, task items, and buttons via `document.createElement()` and `.textContent` (XSS-proof)
- **Storage & Migration (`read` / `write` / `norm`)** = JSON serialization inside `try...catch` across `nb_notices`, `nb_tasks`, `nb_members`, `nb_theme`, `nb_pal`, and `nb_user`; auto-fills missing metadata fields on older cached notices
- **Filter & Sort Pipeline** = Chains department/`Pinned`/`Joined` predicates + keyword search (title/dept/venue/host/desc), then sorts by `Pinned & Newest`, `Oldest First`, `Most Joined`, `Seats Almost Full`, or `A–Z`
- **Board Membership & Roster** = `<dialog id="join-dlg">` adds/updates joined students inside `nb_members`; `<dialog id="mem-dlg">` renders filterable room tabs, initials avatars, and role badges
- **Notice Details, Edit & RSVP** = `<dialog id="view-dlg">` shows full metadata, seat occupancy bar, and recent attendees; `openEdit()` reuses the publish form; `toggleRSVP()` enforces seat limits and updates attendee chips
- **Notice-to-Task Bridge & Pulse** = `+ Task` inserts dept-tagged tasks with duplicate checks; `localISO()` fixes timezone-accurate overdue checks; `renderStats()` computes live KPIs and clickable **Board Pulse** bars
- **Clipboard & Export APIs** = `navigator.clipboard?.writeText()` for sharing; `Blob` + `URL.createObjectURL()` for downloading `noticebytes-backup.json` and `noticebytes-notices.csv`

```javascript
// Safe DOM element builder (XSS-proof)
const el = (tag, cls, txt, fn) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (txt !== undefined) n.textContent = txt;
  if (fn) n.addEventListener("click", fn);
  return n;
};
```

```javascript
// Dynamic Notice Filtering & Sorting Pipeline
const list = notices.filter((n) =>
  (dept === "All" || (dept === "Pinned" ? n.pin : dept === "Joined" ? n.joined : n.dept === dept)) &&
  (!q || `${n.title} ${n.dept} ${n.desc}`.toLowerCase().includes(q))
).sort((a, b) =>
  sortBy === "old" ? a.date.localeCompare(b.date) :
  sortBy === "top" ? (b.count || 0) - (a.count || 0) :
  sortBy === "az" ? a.title.localeCompare(b.title) :
  (b.pin - a.pin) || b.date.localeCompare(a.date)
);
```

---

## 11. Screenshots / Output

Capture and attach the following clean browser-viewport screenshots in your final printed/submitted document:

- **Figure 11.1 — Desktop Light Mode:** Full aurora glassmorphism layout displaying the sticky navbar, live greeting/clock HUD, single-row filters, 2-column notice cards with `joined` counts, and the **My Tasks** sidebar with progress bar.
- **Figure 11.2 — Desktop Dark Mode (Custom Palette):** Demonstrates dark-theme contrast, `color-scheme: dark` calendar icon, drifting color orbs, and live **Violet–Rose** / **Emerald–Teal** / **Amber–Coral** accent switching.
- **Figure 11.3 — Join a Campus Board Modal:** Shows the frosted-backdrop `<dialog>` with Name, Roll/USN, Board Code presets (`NB-MAIN`, `NB-BCA26`, `NB-EXAM`), and inline validation.
- **Figure 11.4 — Publish Notice Form & Toast Notification:** Shows the collapsible form creating a new circular alongside a live confirmation toast.
- **Figure 11.5 — Mobile Responsive View:** Narrow smartphone viewport (`≤ 500px`) proving clean wrapping, readable controls, and zero horizontal overflow.
- **Figure 11.6 — Board Members Roster & Notice Details Modals:** Shows `<dialog id="mem-dlg">` with room tabs, initials avatars, and roles, plus `<dialog id="view-dlg">` showing full metadata, seat occupancy bar, and attendee chips.
- **Figure 11.7 — Browser `localStorage` Persistence Proof:** Chrome DevTools → Application → Local Storage displaying `nb_notices`, `nb_tasks`, `nb_members`, `nb_theme`, `nb_pal`, and `nb_user` intact after page reload.

---

## 12. Advantages

- **Zero Cost & Offline-First:** Runs directly in any browser with no hosting fees, database daemon, or Wi-Fi dependency during viva exams.
- **Premium Modern UI:** Drifting aurora orbs, true frosted glassmorphism, four switchable palettes, and smooth micro-interactions stand out visually from standard static college sites.
- **Minimal & Readable Codebase:** Only **706 lines total** across three text files makes every feature easy to understand, debug, and explain line-by-line to examiners.
- **Seamless Student Workflow:** Combines board joining, event RSVP tracking, search/sorting, clipboard sharing, notice-to-task conversion, overdue alerts, and JSON backup inside one screen.
- **Cross-Device Responsiveness:** Adapts cleanly across desktop, tablet, and smartphone screens from a single codebase.
- **Strong Client-Side Safety:** Protects against XSS via `.textContent` rendering and prevents storage crashes with `try...catch` wrappers.

---

## 13. Future Enhancement

- **Real-Time Multi-Device Sync:** Replace local-only `localStorage` with a backend REST API (**Node.js/Express** or **PHP/MySQL**) and **WebSockets** so room codes sync live across classmates' phones.
- **Authentication & Role-Based Access:** Introduce secure faculty/admin login (publish, edit, archive official notices) and student accounts (bookmark, RSVP, track personal tasks).
- **Circular Attachments & Previews:** Allow uploading official PDF timetables, syllabus documents, and event posters directly to notice cards.
- **Push & Email Alerts:** Trigger automated notifications when urgent **Exam Cell** or **Placement** notices are pinned.
- **Calendar Export & Reminders:** Export task deadlines and joined notice dates to `.ics` calendar files.
- **PWA / Mobile Packaging:** Add a Web App Manifest and Service Worker so NoticeBytes can be installed like a native mobile app with offline caching.

---

## 14. Conclusion

**NoticeBytes** demonstrates how foundational web technologies—**HTML5**, **CSS3**, and **Vanilla JavaScript**—can deliver a modern, practical, and visually impressive digital notice board without external frameworks or server overhead. By pairing **aurora glassmorphism**, **Light/Dark theming**, and **live accent palettes** with genuinely useful student workflows (**live Members Roster**, **Join Board codes**, **notice RSVP with seat limits & attendee chips**, **minimal Summary Strip & By Dept pulse**, **Details & Edit modals**, **integrated task tracking**, and **CSV/JSON exports**), NoticeBytes fulfills every functional, usability, and academic project requirement in **706 lines** of clean, maintainable code.

---

## 15. References

- **Thomas A. Powell** = *The Complete Reference HTML & CSS*, 5th Edition, Tata McGraw-Hill Education, 2017
- **Jon Duckett** = *HTML and CSS: Design and Build Websites*, John Wiley & Sons, 2011
- **Jennifer Niederst Robbins** = *Learning Web Design*, 5th Edition, O'Reilly Media, 2018
- **Marijn Haverbeke** = *Eloquent JavaScript*, 4th Edition, 2024
- **WHATWG** = *HTML Living Standard* (`https://html.spec.whatwg.org/multipage/`)
- **MDN Web Docs (Storage)** = *Web Storage API (`localStorage`)* (`https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API`)
- **MDN Web Docs (Dialog)** = *HTML `<dialog>` Element* (`https://developer.mozilla.org/en-US/docs/Web/HTML/Element/dialog`)
- **MDN Web Docs (Glassmorphism)** = *CSS `backdrop-filter` & Custom Properties* (`https://developer.mozilla.org/en-US/docs/Web/CSS/backdrop-filter`)
- **W3C** = *WCAG 2.2 Contrast Guidelines & Markup/CSS Validators* (`https://validator.w3.org/`, `https://jigsaw.w3.org/css-validator/`)

