(() => {
  "use strict";
  const K = { N: "nb_notices", T: "nb_tasks", M: "nb_theme", P: "nb_pal", U: "nb_user", R: "nb_members" };
  const DEPTS = ["All", "BCA", "BBA", "BBA TT", "BTECH", "BARCH", "BPHARMACY", "BSC", "Exam Cell", "Placements", "Pinned", "Joined"];
  const SEED_N = [
    { id: 1, title: "BCA Sem 1 Practical Viva Schedule", dept: "BCA", date: "2026-12-26", time: "09:30 AM", venue: "Lab 2, CS Block", by: "HOD BCA", prio: "High", desc: "Batch A (Roll 1–30) at 9:30 AM. Carry signed practical records and college ID card.", pin: true, cap: 30, count: 24, joined: false, who: ["Aarav K.", "Diya S.", "Nikhil P."] },
    { id: 2, title: "Exam Form Verification Deadline", dept: "Exam Cell", date: "2026-12-24", time: "04:00 PM", venue: "Exam Cell Counter", by: "Controller of Exams", prio: "High", desc: "Submit paid fee receipt, verified hall-ticket draft, and ID copy before 4:00 PM.", pin: true, cap: 50, count: 41, joined: false, who: ["Ananya R.", "Kabir M.", "Sneha V."] },
    { id: 3, title: "GitHub Portfolio & Placement Prep", dept: "Placements", date: "2026-12-25", time: "02:00 PM", venue: "Seminar Hall", by: "T&P Cell", prio: "Normal", desc: "Hands-on resume clinic, GitHub deployment demo, and mock HR Q&A for final & pre-final years.", pin: false, cap: 40, count: 28, joined: true, who: ["Rohan M.", "Meera T.", "Zoya A."] },
    { id: 4, title: "Smart Robotics & IoT Hackathon", dept: "BTECH", date: "2026-12-28", time: "10:00 AM", venue: "Innovation Lab", by: "IEEE Student Club", prio: "High", desc: "24-hour hardware prototype sprint for B.Tech teams of 2–4. Starter sensor kits provided.", pin: false, cap: 40, count: 36, joined: false, who: ["Vikram S.", "Pooja N.", "Harsh D."] },
    { id: 5, title: "Business Case & Tourism Pitch Day", dept: "BBA TT", date: "2026-12-29", time: "11:00 AM", venue: "Hall 3, Mgmt Block", by: "Dept. of Tourism", prio: "Normal", desc: "Student teams present sustainable eco-tourism & travel startup decks to industry judges.", pin: false, cap: 25, count: 14, joined: false, who: ["Isha G.", "Tanvi B.", "Arjun L."] },
    { id: 6, title: "Studio Jury & Model Exhibition", dept: "BARCH", date: "2026-12-27", time: "09:00 AM", venue: "Design Studio A", by: "Faculty of Arch.", prio: "Normal", desc: "Open exhibition of 1:50 scale residential & civic studio models followed by external jury review.", pin: false, cap: 30, count: 19, joined: false, who: ["Neha J.", "Siddharth K."] },
    { id: 7, title: "Pharmacology Lab Safety Briefing", dept: "BPHARMACY", date: "2026-12-23", time: "10:30 AM", venue: "Pharmacy Block 2", by: "Lab Coordinator", prio: "High", desc: "Mandatory lab coat, chemical-spill protocol, and SOP quiz before accessing wet labs.", pin: false, cap: 35, count: 27, joined: false, who: ["Kiran R.", "Bhavna M.", "Dev P."] },
    { id: 8, title: "National Science Quiz Auditions", dept: "BSC", date: "2026-12-30", time: "11:30 AM", venue: "Room 104, Sci Block", by: "Science Forum", prio: "Normal", desc: "30-minute written prelim covering Physics, Chemistry, and Life Sciences. Top 6 teams advance.", pin: false, cap: 30, count: 16, joined: false, who: ["Aditi S.", "Pranav C."] },
    { id: 9, title: "BBA Marketing Conclave & Workshop", dept: "BBA", date: "2026-12-24", time: "01:30 PM", venue: "Auditorium Annex", by: "Marketing Club", prio: "Normal", desc: "Guest lecture on brand strategy, social media analytics, and live ad-campaign tear-downs.", pin: false, cap: 45, count: 21, joined: false, who: ["Riya D.", "Samar H."] }
  ];
  const SEED_T = [
    { id: 11, title: "Finalize NoticeBytes report", due: "2026-12-25", dept: "BCA", done: false },
    { id: 12, title: "Submit Exam Cell fee receipt", due: "2026-12-22", dept: "Exam Cell", done: false },
    { id: 13, title: "Print lab journal cover page", due: "2026-12-21", dept: "BCA", done: true }
  ];
  const SEED_M = [
    { id: 101, name: "Aarav Kulkarni", roll: "BCA2601", dept: "BCA", code: "NB-MAIN", role: "CR" },
    { id: 102, name: "Diya Sharma", roll: "BCA2608", dept: "BCA", code: "NB-BCA26", role: "Coordinator" },
    { id: 103, name: "Vikram Singh", roll: "BT2614", dept: "BTECH", code: "NB-MAIN", role: "Member" },
    { id: 104, name: "Isha Gupta", roll: "BBATT2604", dept: "BBA TT", code: "NB-MAIN", role: "CR" },
    { id: 105, name: "Neha Joshi", roll: "BA2609", dept: "BARCH", code: "NB-MAIN", role: "Member" },
    { id: 106, name: "Kiran Rao", roll: "BP2611", dept: "BPHARMACY", code: "NB-EXAM", role: "Coordinator" },
    { id: 107, name: "Aditi Shetty", roll: "BSC2605", dept: "BSC", code: "NB-EXAM", role: "Member" },
    { id: 108, name: "Riya Deshmukh", roll: "BBA2617", dept: "BBA", code: "NB-MAIN", role: "Member" }
  ];

  const $ = (id) => document.getElementById(id);
  const el = (tag, cls, txt, fn) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (txt !== undefined) n.textContent = txt;
    if (fn) n.addEventListener("click", fn);
    return n;
  };
  const read = (k, fb) => {
    try { const v = JSON.parse(localStorage.getItem(k)); return v ?? structuredClone(fb); }
    catch { return structuredClone(fb); }
  };
  const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
  const fmt = (d) => d ? new Date(d + "T00:00").toLocaleDateString("en-IN", { day: "2-digit", month: "short" }) : "";
  const localISO = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
  const initials = (name) => name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join("") || "NB";
  const norm = (n) => {
    const ref = SEED_N.find((s) => s.id === n.id) || {};
    return {
      ...n, time: n.time || ref.time || "TBA", venue: n.venue || ref.venue || "Campus",
      by: n.by || ref.by || "Admin", prio: n.prio || ref.prio || (n.pin ? "High" : "Normal"),
      cap: Number(n.cap || ref.cap || 40), count: Number(n.count ?? ref.count ?? 0),
      who: Array.isArray(n.who) ? n.who : (ref.who || [])
    };
  };

  let notices = read(K.N, SEED_N).map(norm), tasks = read(K.T, SEED_T);
  let members = read(K.R, SEED_M), user = read(K.U, null);
  let dept = "All", query = "", tFilter = "all", sortBy = "new", mRoom = "ALL", editId = null, activeId = null, toastT;

  const toast = (msg) => {
    clearTimeout(toastT);
    $("toast").textContent = msg; $("toast").hidden = false;
    toastT = setTimeout(() => ($("toast").hidden = true), 2000);
  };
  const setTheme = (t) => {
    document.documentElement.dataset.theme = t;
    $("theme-btn").textContent = t === "dark" ? "\u2600" : "\u263E";
    try { localStorage.setItem(K.M, t); } catch {}
  };
  const setPal = (p) => {
    document.documentElement.dataset.palette = p;
    document.querySelectorAll(".sw").forEach((s) => s.classList.toggle("on", s.dataset.p === p));
    try { localStorage.setItem(K.P, p); } catch {}
  };
  const addTask = (n) => {
    const dup = tasks.some((t) => t.title.toLowerCase() === n.title.toLowerCase());
    if (!dup) { tasks.unshift({ id: Date.now(), title: n.title, due: n.date, dept: n.dept, done: false }); write(K.T, tasks); renderTasks(); }
    toast(dup ? "Already in tasks" : "Added to My Tasks");
  };
  const toggleRSVP = (n) => {
    if (!n.joined && n.count >= n.cap) return toast("Event is full");
    const me = user?.name || "You";
    n.joined = !n.joined;
    n.count = Math.max(0, n.count + (n.joined ? 1 : -1));
    n.who = n.joined ? [me, ...n.who.filter((w) => w !== me)].slice(0, 6) : n.who.filter((w) => w !== me);
    write(K.N, notices); renderNotices();
    if (activeId === n.id && $("view-dlg").open) openView(n);
    toast(n.joined ? "Joined!" : "RSVP removed");
  };

  const renderUser = () => {
    const code = user?.code || "NB-MAIN";
    $("room-code").textContent = code;
    $("join-btn").textContent = user ? user.name.split(" ")[0] : "Join Board";
    $("join-btn").classList.toggle("user", Boolean(user));
    $("j-leave").hidden = !user;
    $("mem-btn").textContent = `Members (${members.length})`;
    $("avatar-stack").replaceChildren();
    members.slice(0, 4).forEach((m) => $("avatar-stack").append(el("span", "av", initials(m.name))));
    if (members.length > 4) $("avatar-stack").append(el("span", "av more", `+${members.length - 4}`));
  };

  const renderPills = () => {
    $("pills").replaceChildren();
    DEPTS.forEach((d) => {
      const b = el("button", d === dept ? "pill on" : "pill", d);
      b.type = "button"; b.dataset.d = d;
      $("pills").append(b);
    });
  };

  const renderStats = () => {
    const open = tasks.filter((t) => !t.done).length;
    const pct = tasks.length ? Math.round(((tasks.length - open) / tasks.length) * 100) : 0;
    $("k-notices").textContent = notices.length;
    $("k-rsvp").textContent = notices.reduce((s, n) => s + n.count, 0);
    $("k-mem").textContent = members.length;
    $("k-open").textContent = open;
    $("t-meta").textContent = `${pct}%`;
    $("t-bar").style.width = `${pct}%`;

    const map = {};
    notices.forEach((n) => (map[n.dept] = (map[n.dept] || 0) + n.count));
    const rows = Object.entries(map).sort((a, b) => b[1] - a[1]);
    const max = rows[0]?.[1] || 1;
    $("dept-bars").replaceChildren();
    rows.slice(0, 5).forEach(([d, v]) => {
      const row = el("button", "bar-row", undefined, () => { dept = d; renderNotices(); });
      row.type = "button";
      const track = el("div", "prog"), fill = el("div");
      fill.style.width = `${Math.round((v / max) * 100)}%`; track.append(fill);
      row.append(el("span", "", d), track, el("span", "val", String(v)));
      $("dept-bars").append(row);
    });
  };

  const openEdit = (n) => {
    editId = n.id; $("n-form-h").textContent = "Edit Notice"; $("n-submit").textContent = "Save";
    $("n-title").value = n.title; $("n-dept").value = n.dept; $("n-prio").value = n.prio;
    $("n-date").value = n.date; $("n-time").value = n.time; $("n-venue").value = n.venue;
    $("n-cap").value = n.cap; $("n-by").value = n.by; $("n-desc").value = n.desc || "";
    $("n-imp").checked = Boolean(n.pin); toggleForm(true);
  };

  const openView = (n) => {
    activeId = n.id;
    const pct = Math.min(100, Math.round((n.count / n.cap) * 100));
    $("v-tags").replaceChildren(el("span", "tag", n.dept));
    if (n.pin) $("v-tags").append(el("span", "tag imp", "Pinned"));
    else if (n.prio === "High") $("v-tags").append(el("span", "tag imp", "High"));
    $("v-title").textContent = n.title;
    $("v-desc").textContent = n.desc || "No description.";
    $("v-meta").replaceChildren();
    [["Date", fmt(n.date)], ["Time", n.time], ["Venue", n.venue], ["Posted By", n.by]].forEach(([k, v]) => {
      const box = el("div"); box.append(el("small", "", k), el("span", "", v || "—")); $("v-meta").append(box);
    });
    $("v-cap-txt").textContent = `${n.count} / ${n.cap} (${pct}%)`;
    $("v-cap-bar").style.width = `${pct}%`;
    $("v-cap-bar").className = pct >= 100 ? "full" : pct >= 80 ? "warn" : "";
    $("v-who").replaceChildren(...(n.who.length ? n.who.map((w) => el("span", "tag who", w)) : [el("span", "mut", "None yet")]));
    $("v-join").textContent = n.joined ? "Joined \u2713" : (n.count >= n.cap ? "Full" : "Join");
    $("v-join").disabled = !n.joined && n.count >= n.cap;
    $("v-join").onclick = () => toggleRSVP(n);
    $("v-task").onclick = () => addTask(n);
    $("v-pin").textContent = n.pin ? "Unpin" : "Pin";
    $("v-pin").onclick = () => { n.pin = !n.pin; write(K.N, notices); renderNotices(); openView(n); };
    $("v-copy").onclick = () => {
      navigator.clipboard?.writeText(`${n.title} (${n.dept} \u2022 ${fmt(n.date)} ${n.time} \u2022 ${n.venue})`).catch(() => {});
      toast("Copied");
    };
    $("v-edit").onclick = () => { $("view-dlg").close(); openEdit(n); };
    $("v-del").onclick = () => { notices = notices.filter((x) => x.id !== n.id); write(K.N, notices); $("view-dlg").close(); renderNotices(); toast("Deleted"); };
    if (!$("view-dlg").open) $("view-dlg").showModal();
  };

  const renderMembers = () => {
    const rooms = ["ALL", ...new Set(members.map((m) => m.code))];
    $("m-tabs").replaceChildren();
    rooms.forEach((r) => {
      const b = el("button", r === mRoom ? "mini on" : "mini", r === "ALL" ? `All (${members.length})` : `${r} (${members.filter((m) => m.code === r).length})`, () => { mRoom = r; renderMembers(); });
      b.type = "button"; $("m-tabs").append(b);
    });
    const list = mRoom === "ALL" ? members : members.filter((m) => m.code === mRoom);
    $("m-total").textContent = members.length;
    $("m-summary").textContent = `${list.length} of ${members.length} shown`;
    $("m-list").replaceChildren();
    list.forEach((m) => {
      const li = el("li", "m-item"), left = el("div", "row"), info = el("div");
      info.append(el("strong", "", `${m.name}${user?.roll && m.roll === user.roll ? " (You)" : ""}`), el("small", "mut", `${m.roll || "Guest"} \u2022 ${m.dept} \u2022 ${m.code}`));
      left.append(el("span", "av", initials(m.name)), info);
      li.append(left, el("span", m.role === "CR" ? "tag imp" : "tag mem", m.role || "Member"));
      $("m-list").append(li);
    });
  };

  const renderNotices = () => {
    const q = query.trim().toLowerCase();
    const list = notices.filter((n) =>
      (dept === "All" || (dept === "Pinned" ? n.pin : dept === "Joined" ? n.joined : n.dept === dept)) &&
      (!q || `${n.title} ${n.dept} ${n.desc} ${n.venue} ${n.by}`.toLowerCase().includes(q))
    ).sort((a, b) =>
      sortBy === "old" ? a.date.localeCompare(b.date) :
      sortBy === "top" ? b.count - a.count :
      sortBy === "fill" ? (b.count / b.cap) - (a.count / a.cap) :
      sortBy === "az" ? a.title.localeCompare(b.title) :
      (b.pin - a.pin) || b.date.localeCompare(a.date)
    );
    $("n-grid").replaceChildren();
    $("n-empty").hidden = list.length > 0;
    list.forEach((n) => {
      const pct = Math.min(100, Math.round((n.count / n.cap) * 100));
      const full = n.count >= n.cap && !n.joined;
      const card = el("article", n.pin ? "card glass note pin" : "card glass note");
      const top = el("div", "row bet"), tags = el("div", "row");
      tags.append(el("span", "tag", n.dept));
      if (n.pin) tags.append(el("span", "tag imp", "Pinned"));
      top.append(tags, el("time", "mut", fmt(n.date)));

      const title = el("h3", "", n.title, () => openView(n));
      const capW = el("div", "cap-wrap"), track = el("div", "prog"), fill = el("div", pct >= 100 ? "full" : pct >= 80 ? "warn" : "");
      fill.style.width = `${pct}%`; track.append(fill);
      const capTxt = el("div", "row bet");
      capTxt.append(el("small", "mut", `${n.count}/${n.cap} joined`), el("small", "mut", `${Math.max(0, n.cap - n.count)} left`));
      capW.append(track, capTxt);

      const foot = el("div", "n-foot");
      const jBtn = el("button", n.joined ? "mini joined" : "mini", n.joined ? "Joined \u2713" : (full ? "Full" : "Join"), () => toggleRSVP(n));
      jBtn.disabled = full;
      foot.append(jBtn, el("button", "link", "Details \u2192", () => openView(n)));
      card.append(top, title, el("span", "n-sub", `${n.time} \u2022 ${n.venue}`), capW, foot);
      $("n-grid").append(card);
    });
    renderPills(); renderStats();
  };

  const renderTasks = () => {
    const today = localISO();
    $("t-clear").hidden = !tasks.some((t) => t.done);
    const list = tasks.filter((t) => tFilter === "all" || (tFilter === "open" ? !t.done : t.done));
    $("t-list").replaceChildren();
    list.forEach((t) => {
      const li = el("li", t.done ? "t-item done" : "t-item");
      const lbl = el("label"), cb = el("input"); cb.type = "checkbox"; cb.checked = t.done;
      cb.addEventListener("change", () => { t.done = cb.checked; write(K.T, tasks); renderTasks(); });
      const info = el("div");
      info.append(el("span", "", t.title));
      const late = !t.done && t.due && t.due < today;
      const meta = [t.dept, t.due ? `${late ? "Overdue " : ""}${fmt(t.due)}` : ""].filter(Boolean).join(" \u2022 ");
      if (meta) info.append(el("small", late ? "late" : "", meta));
      lbl.append(cb, info);
      li.append(lbl, el("button", "mini del", "\u00D7", () => { tasks = tasks.filter((x) => x.id !== t.id); write(K.T, tasks); renderTasks(); }));
      $("t-list").append(li);
    });
    if (!list.length) $("t-list").append(el("li", "mut", "No tasks."));
    renderStats();
  };

  const toggleForm = (open) => {
    $("n-form").hidden = !open; $("add-btn").setAttribute("aria-expanded", String(open));
    $("n-err").hidden = true; if (open) $("n-title").focus();
    if (!open) { editId = null; $("n-form-h").textContent = "New Notice"; $("n-submit").textContent = "Publish"; }
  };
  const openJoin = () => {
    $("j-name").value = user?.name || ""; $("j-roll").value = user?.roll || "";
    $("j-dept").value = user?.dept || "BCA"; $("j-code").value = user?.code || "NB-BCA26";
    $("j-err").hidden = true; $("join-dlg").showModal();
  };

  $("theme-btn").onclick = () => setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
  $("swatches").onclick = (e) => { const b = e.target.closest(".sw"); if (b) setPal(b.dataset.p); };
  $("add-btn").onclick = () => { if ($("n-form").hidden) { $("n-form").reset(); $("n-date").value = localISO(); $("n-cap").value = 40; } toggleForm($("n-form").hidden); };
  $("n-cancel").onclick = () => toggleForm(false);
  $("search").oninput = (e) => { query = e.target.value; renderNotices(); };
  $("sort").onchange = (e) => { sortBy = e.target.value; renderNotices(); };
  $("pills").onclick = (e) => { const b = e.target.closest(".pill"); if (b) { dept = b.dataset.d; renderNotices(); } };
  $("t-tabs").onclick = (e) => {
    const b = e.target.closest(".tab"); if (!b) return;
    tFilter = b.dataset.f; $("t-tabs").querySelectorAll(".tab").forEach((p) => p.classList.toggle("on", p === b)); renderTasks();
  };
  $("t-clear").onclick = () => { tasks = tasks.filter((t) => !t.done); write(K.T, tasks); renderTasks(); toast("Cleared"); };
  $("code-btn").onclick = () => {
    navigator.clipboard?.writeText($("room-code").textContent).catch(() => {});
    toast(`Copied ${$("room-code").textContent}`);
  };
  document.querySelectorAll(".dlg-x").forEach((b) => (b.onclick = () => b.closest("dialog").close()));
  ["mem-btn", "k-mem-card", "avatar-stack"].forEach((id) => ($(id).onclick = () => { renderMembers(); $("mem-dlg").showModal(); }));
  $("m-join-shortcut").onclick = () => { $("mem-dlg").close(); openJoin(); };
  $("join-btn").onclick = openJoin;
  document.querySelectorAll(".preset").forEach((b) => (b.onclick = () => ($("j-code").value = b.dataset.c)));
  $("j-leave").onclick = () => {
    if (user) members = members.filter((m) => !(m.name === user.name && m.code === user.code && m.role === "Member"));
    user = null; write(K.U, null); write(K.R, members); $("join-dlg").close(); renderUser(); renderStats(); toast("Left board");
  };
  $("join-form").onsubmit = (e) => {
    e.preventDefault();
    const name = $("j-name").value.trim(), roll = $("j-roll").value.trim().toUpperCase();
    const d = $("j-dept").value, code = $("j-code").value.trim().toUpperCase();
    if (!name || !code) { $("j-err").textContent = "Enter name and code."; $("j-err").hidden = false; return; }
    user = { name, roll, dept: d, code };
    const idx = members.findIndex((m) => (roll && m.roll === roll) || m.name.toLowerCase() === name.toLowerCase());
    const rec = { id: idx >= 0 ? members[idx].id : Date.now(), name, roll, dept: d, code, role: idx >= 0 ? members[idx].role : "Member" };
    if (idx >= 0) members[idx] = rec; else members.unshift(rec);
    write(K.U, user); write(K.R, members); $("join-dlg").close(); renderUser(); renderStats();
    toast(`Joined ${code}`);
  };
  $("n-form").onsubmit = (e) => {
    e.preventDefault();
    const title = $("n-title").value.trim(), date = $("n-date").value;
    if (!title || !date) { $("n-err").textContent = "Enter title and date."; $("n-err").hidden = false; return; }
    const data = {
      title, dept: $("n-dept").value, prio: $("n-prio").value, date,
      time: $("n-time").value.trim() || "TBA", venue: $("n-venue").value.trim() || "Campus",
      cap: Math.max(5, Math.min(500, Number($("n-cap").value) || 40)),
      by: $("n-by").value.trim() || (user ? user.name : "Admin"),
      desc: $("n-desc").value.trim(), pin: $("n-imp").checked
    };
    if (editId) {
      const i = notices.findIndex((n) => n.id === editId);
      if (i >= 0) notices[i] = { ...notices[i], ...data };
      toast("Updated");
    } else {
      notices.unshift({ id: Date.now(), ...data, count: user ? 1 : 0, joined: Boolean(user), who: user ? [user.name] : [] });
      toast("Published");
    }
    write(K.N, notices); e.target.reset(); $("n-date").value = localISO();
    toggleForm(false); renderNotices();
  };
  $("t-form").onsubmit = (e) => {
    e.preventDefault();
    const title = $("t-title").value.trim(); if (!title) return;
    tasks.unshift({ id: Date.now(), title, due: $("t-due").value, dept: user?.dept || "", done: false });
    write(K.T, tasks); e.target.reset(); renderTasks(); toast("Task added");
  };
  const dl = (name, content, type) => {
    const a = el("a"); a.href = URL.createObjectURL(new Blob([content], { type })); a.download = name; a.click(); URL.revokeObjectURL(a.href);
  };
  $("export-btn").onclick = () => { dl("noticebytes-backup.json", JSON.stringify({ user, members, notices, tasks }, null, 2), "application/json"); toast("JSON exported"); };
  $("csv-btn").onclick = () => {
    const q = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const csv = ["Title,Dept,Priority,Date,Time,Venue,Posted By,Joined,Capacity", ...notices.map((n) => [n.title, n.dept, n.prio, n.date, n.time, n.venue, n.by, n.count, n.cap].map(q).join(","))].join("\n");
    dl("noticebytes-notices.csv", csv, "text/csv"); toast("CSV exported");
  };
  $("reset-btn").onclick = () => {
    notices = structuredClone(SEED_N); tasks = structuredClone(SEED_T); members = structuredClone(SEED_M);
    write(K.N, notices); write(K.T, tasks); write(K.R, members); renderUser(); renderNotices(); renderTasks(); toast("Reset complete");
  };

  setTheme(localStorage.getItem(K.M) === "dark" ? "dark" : "light");
  setPal(localStorage.getItem(K.P) || "indigo");
  $("n-date").value = localISO();
  renderUser(); renderNotices(); renderTasks();
})();
