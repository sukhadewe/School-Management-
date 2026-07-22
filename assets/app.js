/* ==========================================================================
   Greenfield SMS — application
   A dependency-free, hash-routed clickable prototype implementing the
   Smart School SaaS wireframes in the Broadsheet design system.
   ========================================================================== */
(function () {
  "use strict";
  var DB = window.DB;
  var root = document.getElementById("root");

  /* ---- tiny helpers ---------------------------------------------------- */
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function money(n) { return "₹" + Number(n).toLocaleString("en-IN"); }
  function on(sel, evt, fn, ctx) { $$(sel, ctx).forEach(function (n) { n.addEventListener(evt, fn); }); }

  /* ---- icons (inline stroke SVG) --------------------------------------- */
  var P = {
    dashboard: "M3 3h7v9H3zM14 3h7v5h-7zM14 12h7v9h-7zM3 16h7v5H3z",
    students: "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21a7 7 0 0 1 14 0M17 7a3 3 0 1 1 0 6M22 21a5 5 0 0 0-6-4.8",
    admissions: "M4 4h11l5 5v11H4zM15 4v5h5M8 13h8M8 17h5",
    attendance: "M9 11l3 3L22 4M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11",
    fees: "M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6",
    exams: "M4 19.5A2.5 2.5 0 0 1 6.5 17H20M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z",
    timetable: "M3 4h18v18H3zM3 9h18M8 2v4M16 2v4M8 13h3M8 17h3",
    notices: "M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M13.7 21a2 2 0 0 1-3.4 0",
    reports: "M3 3v18h18M7 14l4-4 3 3 5-6",
    settings: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.6 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.6a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09A1.65 1.65 0 0 0 15 4.6a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z",
    search: "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3",
    bell: "M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M13.7 21a2 2 0 0 1-3.4 0",
    menu: "M3 12h18M3 6h18M3 18h18",
    close: "M18 6L6 18M6 6l12 12",
    plus: "M12 5v14M5 12h14",
    check: "M20 6L9 17l-5-5",
    upload: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12",
    print: "M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6z",
    platform: "M2 3h20v14H2zM8 21h8M12 17v4",
    home: "M3 9.5L12 3l9 6.5V21a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z",
    book: "M4 19.5A2.5 2.5 0 0 1 6.5 17H20M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z",
    chevron: "M9 18l6-6-6-6",
  };
  function icon(name, size) {
    var d = P[name] || P.dashboard;
    return '<svg width="' + (size || 18) + '" height="' + (size || 18) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="' + d + '"/></svg>';
  }

  /* ---- overlays: toast, dialog, drawer --------------------------------- */
  function toast(msg) {
    var wrap = $(".toast-wrap") || (function () { var w = document.createElement("div"); w.className = "toast-wrap"; document.body.appendChild(w); return w; })();
    var t = document.createElement("div"); t.className = "toast"; t.innerHTML = msg; wrap.appendChild(t);
    setTimeout(function () { t.style.transition = "opacity .3s"; t.style.opacity = "0"; setTimeout(function () { t.remove(); }, 300); }, 2200);
  }
  function dialog(html) {
    closeDialog();
    var b = document.createElement("div"); b.className = "dialog-backdrop";
    b.innerHTML = '<div class="dialog" role="dialog" aria-modal="true">' + html + "</div>";
    b.addEventListener("click", function (e) { if (e.target === b) closeDialog(); });
    document.body.appendChild(b);
  }
  function closeDialog() { var b = $(".dialog-backdrop"); if (b) b.remove(); }

  function drawer(headHTML, bodyHTML, footHTML) {
    closeDrawer();
    var scrim = document.createElement("div"); scrim.className = "drawer-scrim";
    var d = document.createElement("aside"); d.className = "drawer"; d.setAttribute("role", "dialog"); d.setAttribute("aria-modal", "true");
    d.innerHTML = '<div class="drawer-head">' + headHTML + '<button class="btn btn-icon btn-ghost" data-close-drawer aria-label="Close">' + icon("close") + "</button></div>" +
      '<div class="drawer-body">' + bodyHTML + "</div>" +
      (footHTML ? '<div class="drawer-foot">' + footHTML + "</div>" : "");
    document.body.appendChild(scrim); document.body.appendChild(d);
    scrim.addEventListener("click", closeDrawer);
    on("[data-close-drawer]", "click", closeDrawer, d);
    requestAnimationFrame(function () { scrim.classList.add("open"); d.classList.add("open"); });
    return d;
  }
  function closeDrawer() {
    var d = $(".drawer"), s = $(".drawer-scrim");
    if (d) { d.classList.remove("open"); setTimeout(function () { d.remove(); }, 220); }
    if (s) { s.classList.remove("open"); setTimeout(function () { s.remove(); }, 220); }
  }
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") { closeDrawer(); closeDialog(); } });

  /* ---- transient UI state ---------------------------------------------- */
  var state = {
    dashMode: "kpi",           // kpi | task | owner
    studentFilter: { cls: "X", sec: "A", q: "" },
    selectedStudent: null,
    onboardStep: 2,            // 0-based index → currently "Classes"
    onboardTerm: "Grade",
    onboardSectionTerm: "Section",
    onboardPreset: "K–12 CBSE",
    parentChild: 0,
  };

  /* =====================================================================
     ROUTER
     ===================================================================== */
  function parseHash() {
    var h = (location.hash || "#/").replace(/^#\/?/, "");
    var parts = h.split("/").filter(Boolean);
    return { app: parts[0] || "home", view: parts[1] || "", parts: parts };
  }
  function go(hash) { location.hash = hash; }
  window.addEventListener("hashchange", render);

  function render() {
    var r = parseHash();
    closeDrawer(); closeDialog();
    if (r.app === "home") return renderLanding();
    if (r.app === "admin") return renderAdmin(r.view || "dashboard");
    if (r.app === "platform") return renderPlatform();
    if (r.app === "teacher") return renderTeacher(r.view || "home");
    if (r.app === "parent") return renderParent();
    renderLanding();
  }

  /* =====================================================================
     LANDING / ROLE PICKER
     ===================================================================== */
  function renderLanding() {
    var roles = [
      { href: "#/admin/dashboard", ic: "🏫", h: "School Admin", p: "Dashboard, students, admissions, fees, exams and setup for a single school or a multi-branch group." },
      { href: "#/teacher/home", ic: "🍎", h: "Teacher", p: "Mobile portal — mark attendance in one thumb, enter marks, set homework, review parent requests." },
      { href: "#/parent/home", ic: "👨‍👩‍👧", h: "Parent", p: "Track every child in one place — fees, attendance, homework, results and notices." },
      { href: "#/platform", ic: "🛰️", h: "Platform Admin", p: "SaaS super-admin — tenants, plans, usage, billing health and announcements across all schools." },
    ];
    root.innerHTML =
      '<div class="landing">' +
        '<div class="landing-head"><h1 style="font-size:46px;margin:0">Greenfield</h1>' +
        '<div style="font-family:var(--font-hand);font-size:26px;color:var(--color-accent)">School Management, set like a broadsheet</div></div>' +
        '<div class="landing-rule"><span>Smart School SaaS</span><span>Session ' + esc(DB.school.session) + '</span><span>Wireframes → Hi-fi</span></div>' +
        '<p class="mt-4" style="max-width:640px;font-size:16px">A clickable implementation of the key-screen wireframes. Pick a role to enter its app — every screen is real, navigable and interactive.</p>' +
        '<div class="roles">' + roles.map(function (r) {
          return '<a class="role-card" href="' + r.href + '"><div class="role-ic">' + r.ic + "</div>" +
            "<h3>" + esc(r.h) + "</h3><p>" + esc(r.p) + '</p><div class="go">Enter ' + esc(r.h) + " →</div></a>";
        }).join("") + "</div>" +
        '<p class="text-muted mt-4" style="font-size:12.5px">Demo data only · no backend · built on the Broadsheet design system.</p>' +
      "</div>";
    document.title = "Greenfield SMS";
  }

  /* =====================================================================
     ADMIN SHELL
     ===================================================================== */
  var ADMIN_NAV = [
    { key: "dashboard", label: "Dashboard", ic: "dashboard" },
    { key: "students", label: "Students", ic: "students" },
    { key: "admissions", label: "Admissions", ic: "admissions", badge: 7 },
    { key: "attendance", label: "Attendance", ic: "attendance" },
    { key: "fees", label: "Fees", ic: "fees", badge: 3 },
    { key: "exams", label: "Exams", ic: "exams" },
    { key: "timetable", label: "Timetable", ic: "timetable" },
    { key: "notices", label: "Notices", ic: "notices" },
    { key: "reports", label: "Reports", ic: "reports" },
    { key: "onboarding", label: "Setup wizard", ic: "settings" },
  ];

  function renderAdmin(view) {
    var titleMap = { dashboard: "Dashboard", students: "Students", admissions: "Admissions 2026–27", attendance: "Attendance", fees: "Collect fees", exams: "Examinations", timetable: "Timetable", notices: "Notices", reports: "Reports", onboarding: "Set up your school", settings: "Settings" };
    var s = DB.school;
    root.innerHTML =
      '<div class="app">' +
        '<aside class="sidebar" id="adminSidebar">' +
          '<div class="sidebar-brand"><span class="mark">G</span><span>Greenfield</span></div>' +
          '<div class="sidebar-scope">' +
            '<span class="chip">Branch: Main ▾</span>' +
            '<span class="chip">Session ' + esc(s.session) + " ▾</span>" +
          "</div>" +
          '<nav class="sidebar-nav">' + ADMIN_NAV.map(function (n) {
            return '<a class="nav-item ' + (n.key === view ? "on" : "") + '" href="#/admin/' + n.key + '">' +
              '<span class="ic">' + icon(n.ic) + "</span>" + esc(n.label) +
              (n.badge ? '<span class="badge">' + n.badge + "</span>" : "") + "</a>";
          }).join("") + "</nav>" +
          '<div class="sidebar-foot"><a href="#/">← All roles</a></div>' +
        "</aside>" +
        '<div class="main">' +
          '<header class="topbar">' +
            '<button class="btn btn-icon btn-ghost menu-btn" id="menuBtn" aria-label="Menu">' + icon("menu") + "</button>" +
            "<h1>" + esc(titleMap[view] || "Dashboard") + "</h1>" +
            '<div class="spacer"></div>' +
            '<div class="search">' + icon("search", 15) + "<span>Search students, receipts, staff…</span></div>" +
            '<button class="btn btn-icon btn-ghost" aria-label="Notifications">' + icon("bell") + "</button>" +
            '<div class="avatar" title="' + esc(s.admin.name) + '">' + esc(s.admin.initials) + "</div>" +
          "</header>" +
          '<div class="content" id="adminContent"></div>' +
        "</div>" +
      "</div>";
    on("#menuBtn", "click", function () { $("#adminSidebar").classList.toggle("open"); });
    var c = $("#adminContent");
    ({
      dashboard: viewDashboard, students: viewStudents, admissions: viewAdmissions,
      attendance: viewAttendance, fees: viewFees, exams: viewExams, timetable: viewTimetable,
      notices: viewNotices, reports: viewReports, onboarding: viewOnboarding,
    }[view] || viewDashboard)(c);
    document.title = "Greenfield · " + (titleMap[view] || "Admin");
  }

  /* ---- Dashboard (KPI / Task / Owner) ---------------------------------- */
  function viewDashboard(c) {
    var modes = [{ k: "kpi", l: "KPI-first" }, { k: "task", l: "What needs me" }, { k: "owner", l: "Owner · branches" }];
    c.innerHTML =
      '<div class="page-head"><div><h2 style="margin:0">Good morning, ' + esc(DB.school.admin.name.split(" ")[0]) + "</h2>" +
      '<div class="text-muted">Monday, 22 July 2026 · Main Campus</div></div>' +
      '<div class="spacer"></div><div class="flex gap-2" id="dashModes">' +
      modes.map(function (m) { return '<span class="chip ' + (state.dashMode === m.k ? "on" : "") + '" data-mode="' + m.k + '">' + esc(m.l) + "</span>"; }).join("") +
      '</div></div><div id="dashBody"></div>';
    on("#dashModes .chip", "click", function () { state.dashMode = this.getAttribute("data-mode"); viewDashboard(c); });
    var body = $("#dashBody");
    if (state.dashMode === "task") return dashTask(body);
    if (state.dashMode === "owner") return dashOwner(body);
    dashKpi(body);
  }

  function dashKpi(b) {
    var k = DB.kpis;
    var cards = [
      { v: k.students.toLocaleString("en-IN"), l: "Students" },
      { v: k.attendanceToday + "%", l: "Attendance today", cls: "acc" },
      { v: k.collectedMonth, l: "Collected this month" },
      { v: k.pendingDues, l: "Pending dues", cls: "acc2" },
      { v: "+" + k.newAdmissions, l: "New admissions" },
    ];
    b.innerHTML =
      '<div class="kpi-row">' + cards.map(function (c) {
        return '<div class="kpi"><div class="val ' + (c.cls || "") + '">' + esc(c.v) + '</div><div class="lbl">' + esc(c.l) + "</div></div>";
      }).join("") + "</div>" +
      '<div class="grid cols-2">' +
        '<div class="card"><div class="between"><div class="card-title">Fee collection — last 30 days</div><span class="tag tag-accent">₹4.2L</span></div>' +
          barsHTML(DB.feeTrend) +
          '<div class="axis"><span>3 Jul</span><span>10 Jul</span><span>17 Jul</span><span>Today</span></div></div>' +
        '<div class="card"><div class="card-title">Today at a glance</div><ul class="feed">' +
          '<li><span class="dot acc2"></span>' + DB.kpis.staffAbsent + ' staff absent — 2 substitutions pending</li>' +
          '<li><span class="dot acc2"></span>' + DB.kpis.feeApprovals + ' fee approvals waiting</li>' +
          '<li><span class="dot"></span>Unit Test 2 marks due Friday</li>' +
          '<li><span class="dot"></span>PTM notice unread by 210 parents</li>' +
        "</ul></div>" +
      "</div>" +
      '<div class="card mt-3"><div class="card-title">Recent activity</div><ul class="feed">' +
        DB.activity.map(function (a) { return '<li><span class="dot ' + a.cls + '"></span>' + esc(a.text) + "</li>"; }).join("") +
      "</ul></div>";
  }

  function dashTask(b) {
    b.innerHTML =
      '<div class="between mb-2"><h3 style="margin:0">6 things need you</h3><span class="text-muted">glance at the numbers, act on the list</span></div>' +
      '<div id="taskList" class="mt-2">' + DB.tasks.map(taskItemHTML).join("") + "</div>" +
      '<div class="kpi-row mt-4">' +
        '<div class="kpi"><div class="val">93%</div><div class="lbl">Attendance</div></div>' +
        '<div class="kpi"><div class="val">' + esc(DB.kpis.collectedToday) + '</div><div class="lbl">Collected today</div></div>' +
        '<div class="kpi"><div class="val">' + DB.kpis.enquiriesNew + '</div><div class="lbl">New enquiries</div></div>' +
      "</div><p class=\"text-muted\" style=\"font-size:13px\">KPIs demoted below the task inbox — glance, don't dwell.</p>";
    on("#taskList [data-act]", "click", function () {
      var wrap = this.closest("[data-task]"), id = wrap.getAttribute("data-task"), act = this.getAttribute("data-act");
      if (act === "Open pipeline") return go("#/admin/admissions");
      if (act === "View") return go("#/admin/exams");
      wrap.style.transition = "opacity .2s, transform .2s"; wrap.style.opacity = "0"; wrap.style.transform = "translateX(20px)";
      setTimeout(function () { wrap.remove(); }, 200);
      toast(act === "Approve" ? "Approved ✓ parent notified" : act + " ✓");
    });
  }
  function taskItemHTML(t) {
    var toneCls = t.tone === "danger" ? "tag-danger" : "tag-neutral";
    return '<div class="task-item" data-task="' + t.id + '">' +
      '<span class="tag ' + toneCls + '">' + esc(t.kind) + "</span>" +
      '<div class="grow">' + esc(t.text) + "</div>" +
      '<div class="actions">' + t.actions.map(function (a, i) {
        return '<button class="btn btn-sm ' + (i === 0 ? "btn-primary" : "btn-secondary") + '" data-act="' + esc(a) + '">' + esc(a) + "</button>";
      }).join("") + "</div></div>";
  }

  function dashOwner(b) {
    b.innerHTML =
      '<h3>Branch comparison — July 2026</h3>' +
      '<div class="card" style="padding:0;overflow-x:auto"><table class="table"><thead><tr>' +
        "<th>Branch</th><th class='num'>Students</th><th class='num'>Attend.</th><th class='num'>Collected</th><th class='num'>Dues</th><th class='num'>Admissions</th><th></th>" +
      "</tr></thead><tbody>" +
      DB.branches.map(function (br) {
        return "<tr><td><b>" + esc(br.name) + "</b></td><td class='num'>" + br.students.toLocaleString("en-IN") + "</td>" +
          "<td class='num " + (br.attend >= 95 ? "ok" : "") + "'>" + br.attend + "%</td><td class='num'>" + esc(br.collected) + "</td>" +
          "<td class='num acc2'>" + esc(br.dues) + "</td><td class='num'>" + br.admissions + "</td>" +
          "<td class='num'><button class='btn btn-sm btn-secondary' data-branch='" + esc(br.name) + "'>Open</button></td></tr>";
      }).join("") + "</tbody></table></div>" +
      '<div class="grid cols-2e mt-3">' +
        '<div class="card"><div class="card-title">Admission funnel (group)</div><div class="funnel mt-2">' +
          DB.admissionFunnel.map(function (f) { return '<div class="step" style="width:' + f.pct + '%"><span>' + esc(f.label) + " · " + f.n + "</span></div>"; }).join("") +
        "</div></div>" +
        '<div class="card"><div class="card-title">Dues ageing</div>' + barsHTML(DB.duesAgeing.map(function (d) { return d.pct; }), DB.duesAgeing.map(function (d) { return d.mg ? "mg" : ""; })) +
          '<div class="axis">' + DB.duesAgeing.map(function (d) { return "<span>" + esc(d.label) + "</span>"; }).join("") + "</div></div>" +
      "</div>";
    on("[data-branch]", "click", function () { toast("Opening " + this.getAttribute("data-branch") + "…"); go("#/admin/dashboard"); });
  }

  function barsHTML(vals, classes) {
    return '<div class="bars mt-2">' + vals.map(function (v, i) {
      var cls = classes && classes[i] ? classes[i] : (v === Math.max.apply(null, vals) ? "hi" : "");
      return '<div class="bar ' + cls + '" style="height:' + v + '%"></div>';
    }).join("") + "</div>";
  }

  /* ---- Students -------------------------------------------------------- */
  function viewStudents(c) {
    var f = state.studentFilter;
    var classes = ["X", "VIII", "VI", "III"];
    c.innerHTML =
      '<div class="toolbar">' +
        '<label class="sr-only" for="fCls">Class</label><select class="input" id="fCls" style="width:auto">' +
          classes.map(function (x) { return '<option ' + (x === f.cls ? "selected" : "") + ">Class " + x + "</option>"; }).join("") + "</select>" +
        '<select class="input" id="fSec" style="width:auto"><option>Section A</option><option>Section B</option><option>All sections</option></select>' +
        '<select class="input" id="fStatus" style="width:auto"><option>Status: Active</option><option>All</option></select>' +
        '<div class="search" style="flex:1;min-width:200px">' + icon("search", 15) + '<input id="fQ" placeholder="Search name / adm # / guardian" style="border:0;background:transparent;font:inherit;flex:1;outline:none" value="' + esc(f.q) + '"></div>' +
        '<button class="btn btn-secondary btn-sm">' + icon("upload", 15) + " Import Excel</button>" +
        '<button class="btn btn-primary btn-sm">' + icon("plus", 15) + " Add student</button>" +
      "</div>" +
      '<div class="card" style="padding:0;overflow-x:auto"><table class="table"><thead><tr>' +
        "<th>Adm #</th><th>Name</th><th>Class</th><th>Guardian</th><th class='num'>Dues</th>" +
      "</tr></thead><tbody id='stuRows'></tbody></table></div>" +
      "<p class='hand' style='margin-top:10px'>Bulk-select rows → transfer class / branch, print ID cards. Click a row for the full profile.</p>";

    function draw() {
      var f = state.studentFilter;
      var rows = DB.students.filter(function (s) {
        if (f.cls && s.cls !== f.cls) return false;
        if (f.sec && f.sec !== "All" && s.sec !== f.sec) return false;
        if (f.q) { var q = f.q.toLowerCase(); if ((s.name + " " + s.adm + " " + s.guardian).toLowerCase().indexOf(q) < 0) return false; }
        return true;
      });
      $("#stuRows").innerHTML = rows.length ? rows.map(function (s) {
        return '<tr class="clickable ' + (state.selectedStudent === s.adm ? "is-selected" : "") + '" data-adm="' + s.adm + '">' +
          "<td class='mono'>" + esc(s.adm) + "</td><td><b>" + esc(s.name) + "</b></td><td>" + esc(s.cls + "-" + s.sec) + "</td>" +
          "<td>" + esc(s.guardian) + "</td><td class='num'>" + (s.dues ? '<span class="acc2">' + money(s.dues) + "</span>" : "—") + "</td></tr>";
      }).join("") : "<tr><td colspan='5' class='text-muted' style='padding:20px'>No students match these filters.</td></tr>";
      on("#stuRows tr[data-adm]", "click", function () { openStudent(this.getAttribute("data-adm")); });
    }
    $("#fCls").addEventListener("change", function () { state.studentFilter.cls = this.value.replace("Class ", ""); draw(); });
    $("#fSec").addEventListener("change", function () { state.studentFilter.sec = this.value === "All sections" ? "All" : this.value.replace("Section ", ""); draw(); });
    $("#fQ").addEventListener("input", function () { state.studentFilter.q = this.value; draw(); });
    draw();
  }

  function openStudent(adm) {
    state.selectedStudent = adm;
    var s = DB.students.filter(function (x) { return x.adm === adm; })[0];
    if (!s) return;
    $$("#stuRows tr").forEach(function (r) { r.classList.toggle("is-selected", r.getAttribute("data-adm") === adm); });
    var tabs = ["Profile", "Guardians", "Fees", "Attendance", "Docs"];
    var head = '<div><div class="flex gap-2" style="align-items:center">' +
      '<div class="avatar" style="width:44px;height:44px;font-size:16px">' + esc(s.name.split(" ").map(function (w) { return w[0]; }).join("")) + "</div>" +
      "<div><h3 style='margin:0'>" + esc(s.name) + "</h3><div class='text-muted' style='font-size:12.5px'>" + esc(s.adm + " · " + s.cls + "-" + s.sec + " · Roll " + s.roll) + " · " + esc(s.status) + "</div></div></div>" +
      (s.sibling ? '<div class="mt-2" style="font-size:13px">Sibling: <a href="#/admin/students">' + esc(s.sibling) + " 🔗</a></div>" : "") + "</div>";
    var body =
      '<div class="tabs" id="stuTabs">' + tabs.map(function (t, i) { return '<span class="tab ' + (i === 0 ? "on" : "") + '" data-tab="' + t + '">' + t + "</span>"; }).join("") + "</div>" +
      '<div id="stuTabBody"></div>';
    var foot = '<button class="btn btn-secondary btn-sm">Edit</button><button class="btn btn-secondary btn-sm">History</button><button class="btn btn-primary btn-sm">' + icon("print", 15) + " ID card</button>";
    drawer(head, body, foot);
    function tabContent(t) {
      if (t === "Fees") return '<p>Outstanding: <b class="acc2">' + (s.dues ? money(s.dues) : "Nil") + '</b></p><p class="text-muted">Last receipt #R-2041 · ' + money(12500) + ' on 18 Jul.</p><a class="btn btn-primary btn-sm" href="#/admin/fees">Collect fees →</a>';
      if (t === "Attendance") return '<p>This term: <b class="' + (s.attendance >= 90 ? "ok" : "acc2") + '">' + s.attendance + '%</b></p>' + barsHTML([88, 92, 95, 90, 94, s.attendance]);
      if (t === "Docs") return '<ul class="feed">' +
        '<li><span class="dot ' + (s.docs.birth ? "acc" : "acc2") + '"></span>Birth certificate — ' + (s.docs.birth ? "✓ verified" : "pending") + "</li>" +
        '<li><span class="dot ' + (s.docs.tc ? "acc" : "acc2") + '"></span>Transfer certificate — ' + (s.docs.tc ? "✓ verified" : '<span class="acc2">pending</span>') + "</li>" +
        '<li><span class="dot ' + (s.docs.aadhaar ? "acc" : "acc2") + '"></span>Aadhaar — ' + (s.docs.aadhaar ? "✓ verified" : '<span class="acc2">pending</span>') + "</li></ul>";
      if (t === "Guardians") return '<div class="card"><b>' + esc(s.guardian) + "</b><div class='text-muted'>Primary guardian · " + esc(s.phone) + "</div></div>";
      return '<div class="grid gap-2">' +
        row("Admission no.", s.adm) + row("Class / Section", s.cls + "-" + s.sec) + row("Roll", s.roll) +
        row("Guardian", s.guardian) + row("Phone", s.phone) + row("Status", s.status) + "</div>";
    }
    function row(k, v) { return '<div class="between" style="border-bottom:1px solid var(--color-divider);padding:7px 0"><span class="text-muted">' + esc(k) + "</span><b>" + esc(v) + "</b></div>"; }
    function drawTab(t) { $("#stuTabBody").innerHTML = tabContent(t); }
    on("#stuTabs .tab", "click", function () {
      $$("#stuTabs .tab").forEach(function (x) { x.classList.remove("on"); }); this.classList.add("on"); drawTab(this.getAttribute("data-tab"));
    });
    drawTab("Profile");
  }

  /* ---- Admissions kanban ----------------------------------------------- */
  function viewAdmissions(c) {
    c.innerHTML =
      '<div class="toolbar"><select class="input" style="width:auto"><option>Counselor: All</option><option>Meena</option><option>Rahul</option></select>' +
        '<select class="input" style="width:auto"><option>Class: All</option></select><div class="spacer" style="flex:1"></div>' +
        '<button class="btn btn-secondary btn-sm">' + icon("reports", 15) + " Conversion report</button>" +
        '<button class="btn btn-primary btn-sm">' + icon("plus", 15) + " New enquiry</button></div>" +
      '<div class="kanban" id="kanban"></div>' +
      '<p class="hand" style="margin-top:10px">Drag a card between stages · click a card for enquiry detail with the follow-up log.</p>';
    drawKanban();
  }
  function drawKanban() {
    var k = $("#kanban"); var stages = DB.pipeline.stages;
    k.innerHTML = stages.map(function (st) {
      var cards = DB.pipeline.cards.filter(function (c) { return c.stage === st; });
      var win = st === "Confirmed";
      return '<div class="kcol ' + (win ? "win" : "") + '" data-stage="' + esc(st) + '">' +
        '<div class="kcol-head"><span>' + esc(st) + (win ? " ✓" : "") + '</span><span>' + cards.length + "</span></div>" +
        '<div class="kcol-body">' + cards.map(function (c) {
          return '<div class="kcard ' + (c.flag ? "flag" : "") + '" draggable="true" data-id="' + c.id + '">' +
            '<div class="kname">' + esc(c.name) + '</div><div class="kmeta">' + esc(c.cls) + " · " + esc(c.source) +
            (c.counselor ? "<br>👤 " + esc(c.counselor) : "") + (c.note ? ' · <span class="acc2">' + esc(c.note) + "</span>" : "") + "</div></div>";
        }).join("") + "</div></div>";
    }).join("");

    var dragId = null;
    on(".kcard", "dragstart", function (e) { dragId = this.getAttribute("data-id"); this.classList.add("dragging"); e.dataTransfer.effectAllowed = "move"; });
    on(".kcard", "dragend", function () { this.classList.remove("dragging"); });
    on(".kcard", "click", function () { openEnquiry(this.getAttribute("data-id")); });
    on(".kcol", "dragover", function (e) { e.preventDefault(); this.classList.add("dragover"); });
    on(".kcol", "dragleave", function () { this.classList.remove("dragover"); });
    on(".kcol", "drop", function (e) {
      e.preventDefault(); this.classList.remove("dragover");
      var st = this.getAttribute("data-stage");
      var card = DB.pipeline.cards.filter(function (c) { return c.id === dragId; })[0];
      if (card && card.stage !== st) { card.stage = st; drawKanban(); toast(card.name + " → " + st); }
    });
  }
  function openEnquiry(id) {
    var c = DB.pipeline.cards.filter(function (x) { return x.id === id; })[0]; if (!c) return;
    var head = "<div><h3 style='margin:0'>" + esc(c.name) + "</h3><div class='text-muted'>" + esc(c.cls) + " · " + esc(c.source) + " · " + esc(c.stage) + "</div></div>";
    var body =
      '<div class="grid gap-2">' +
      '<div class="between" style="border-bottom:1px solid var(--color-divider);padding:7px 0"><span class="text-muted">Counselor</span><b>' + esc(c.counselor || "—") + "</b></div>" +
      '<div class="between" style="border-bottom:1px solid var(--color-divider);padding:7px 0"><span class="text-muted">Next step</span><b>' + esc(c.note || "schedule follow-up") + "</b></div></div>" +
      '<h4 class="mt-4">Follow-up log</h4><ul class="feed">' +
      '<li><span class="dot acc"></span>Enquiry created via ' + esc(c.source) + "</li>" +
      '<li><span class="dot"></span>Called guardian — interested, sent brochure</li>' +
      '<li><span class="dot acc2"></span>' + esc(c.note || "awaiting next action") + "</li></ul>";
    drawer(head, body, '<button class="btn btn-secondary btn-sm">Log call</button><button class="btn btn-primary btn-sm">Advance stage</button>');
  }

  /* ---- Fees collection ------------------------------------------------- */
  function viewFees(c) {
    var stu = DB.students[0];
    c.innerHTML =
      '<div class="toolbar"><div class="search" style="flex:1;min-width:220px">' + icon("search", 15) + '<span>Search student by name / adm # / phone…</span></div>' +
        '<span class="tag tag-accent">Daily collection ' + esc(DB.kpis.collectedToday) + "</span></div>" +
      '<div class="grid cols-2">' +
        '<div class="card"><div class="flex gap-2" style="align-items:center">' +
          '<div class="avatar" style="width:40px;height:40px">' + esc(stu.name.split(" ").map(function (w) { return w[0]; }).join("")) + "</div>" +
          "<div><b>" + esc(stu.name) + "</b> · " + esc(stu.cls + "-" + stu.sec) + " · " + esc(stu.adm) + "<div class='text-muted' style='font-size:12px'>Guardian: " + esc(stu.guardian) + " · " + esc(stu.phone) + "</div></div></div>" +
          '<table class="table mt-3"><thead><tr><th style="width:34px"></th><th>Fee head</th><th>Due</th><th class="num">Amount</th></tr></thead><tbody id="feeRows"></tbody></table>' +
          '<div class="mt-2" style="font-size:13px">Concession: ' + esc(DB.concession.label) + " −" + money(DB.concession.amount) + ' <span class="tag tag-ok">approved</span></div></div>' +
        '<div class="card" id="payPanel"></div>' +
      "</div>";
    function drawRows() {
      $("#feeRows").innerHTML = DB.feeHeads.map(function (f) {
        return "<tr><td><input type='checkbox' data-fee='" + f.id + "' " + (f.checked ? "checked" : "") + "></td>" +
          "<td>" + esc(f.head) + "</td><td>" + esc(f.due) + (f.overdue ? " <span class='acc2'>overdue</span>" : "") + "</td>" +
          "<td class='num'>" + money(f.amount) + "</td></tr>";
      }).join("");
      on("#feeRows [data-fee]", "change", function () {
        var f = DB.feeHeads.filter(function (x) { return x.id === this.getAttribute("data-fee"); }.bind(this))[0];
        f.checked = this.checked; drawPay();
      });
    }
    function drawPay() {
      var sel = DB.feeHeads.filter(function (f) { return f.checked; });
      var gross = sel.reduce(function (a, f) { return a + f.amount; }, 0);
      var conc = gross > 0 ? DB.concession.amount : 0;
      var payable = Math.max(0, gross - conc);
      $("#payPanel").innerHTML =
        '<div class="card-title">Payment</div>' +
        '<div class="flex gap-1 wrap" id="methods">' + DB.payMethods.map(function (m, i) { return '<span class="chip ' + (i === 0 ? "on" : "") + '" data-m="' + m + '">' + m + "</span>"; }).join("") + "</div>" +
        '<div class="mt-3" style="font-size:14px">' +
          '<div class="between" style="padding:4px 0"><span>Selected total</span><b>' + money(gross) + "</b></div>" +
          '<div class="between" style="padding:4px 0"><span>Concession</span><b>−' + money(conc) + "</b></div>" +
          '<div class="between" style="padding:8px 0;border-top:1.5px solid var(--color-text);margin-top:4px"><span>Payable</span><b style="font-size:22px">' + money(payable) + "</b></div>" +
        "</div>" +
        '<div class="field mt-2"><label>Or take a partial amount</label><input class="input" id="partial" placeholder="₹ amount" inputmode="numeric"></div>' +
        '<button class="btn btn-primary btn-block mt-2" id="collectBtn" ' + (payable === 0 ? "disabled" : "") + ">" + icon("print", 15) + " Collect &amp; print receipt</button>" +
        "<p class='text-muted' style='font-size:12px;margin-top:8px'>Receipt auto-numbered · SMS + WhatsApp confirmation to parent.</p>";
      on("#methods .chip", "click", function () { $$("#methods .chip").forEach(function (x) { x.classList.remove("on"); }); this.classList.add("on"); });
      var cb = $("#collectBtn"); if (cb) cb.addEventListener("click", function () {
        var m = $("#methods .chip.on").getAttribute("data-m");
        var partial = parseInt(($("#partial").value || "").replace(/\D/g, ""), 10);
        var amt = partial > 0 ? partial : payable;
        dialog('<h3>Receipt #R-2042</h3><p class="text-muted">' + esc(stu.name) + " · " + esc(stu.cls + "-" + stu.sec) + "</p>" +
          '<div class="between" style="padding:6px 0;border-top:1px solid var(--color-divider);border-bottom:1px solid var(--color-divider)"><span>Paid via ' + esc(m) + "</span><b style='font-size:20px'>" + money(amt) + "</b></div>" +
          '<p class="mt-2" style="font-size:13px">Sent to parent on WhatsApp + SMS.</p>' +
          '<div class="dialog-actions"><button class="btn btn-secondary" data-dc>Close</button><button class="btn btn-primary" data-dc>' + icon("print", 15) + " Print</button></div>");
        on("[data-dc]", "click", closeDialog);
        toast("Collected " + money(amt) + " via " + m + " ✓");
      });
    }
    drawRows(); drawPay();
  }

  /* ---- Exams: marks entry + report card -------------------------------- */
  function viewExams(c) {
    var ex = DB.exam;
    c.innerHTML =
      '<div class="page-head"><div><h3 style="margin:0">' + esc(ex.title + " · " + ex.cls + " · " + ex.subject) + "</h3>" +
        '<span class="tag tag-neutral">Max ' + ex.max + " · Pass " + ex.pass + "</span></div><div class='spacer'></div>" +
        '<button class="btn btn-secondary btn-sm">' + icon("upload", 15) + " Import Excel</button>" +
        '<button class="btn btn-primary btn-sm" id="submitMarks">Submit for verification</button></div>' +
      '<div class="grid cols-2">' +
        '<div class="card" style="padding:0;overflow-x:auto"><table class="table"><thead><tr><th>Roll</th><th>Student</th><th class="num">Marks /' + ex.max + '</th><th>AB</th><th>Remark</th></tr></thead><tbody id="markRows"></tbody></table>' +
          '<p class="hand" style="padding:0 10px 10px">Tab / Enter moves down · locks after publish (unlock needs permission).</p></div>' +
        '<div class="card"><div class="card-title">Report card preview</div><div id="reportCard"></div>' +
          '<div class="flex gap-2 mt-3"><button class="btn btn-secondary btn-sm">Bulk PDF</button><button class="btn btn-primary btn-sm" id="publishBtn">Publish to parents</button></div></div>' +
      "</div>";
    function drawRows() {
      $("#markRows").innerHTML = ex.rows.map(function (r, i) {
        var fail = r.marks != null && r.marks < ex.pass;
        return "<tr><td>" + r.roll + "</td><td>" + esc(r.name) + "</td>" +
          "<td class='num'><input class='marks-input " + (r.absent ? "ab" : fail ? "fail" : "") + "' data-i='" + i + "' value='" + (r.absent ? "" : (r.marks == null ? "" : r.marks)) + "' " + (r.absent ? "disabled" : "") + " inputmode='numeric'></td>" +
          "<td><input type='checkbox' data-ab='" + i + "' " + (r.absent ? "checked" : "") + "></td>" +
          "<td class='hand' data-rem='" + i + "'>" + esc(r.remark || "") + "</td></tr>";
      }).join("");
      on("#markRows [data-i]", "input", function () {
        var i = +this.getAttribute("data-i"); var v = this.value.replace(/\D/g, "");
        ex.rows[i].marks = v === "" ? null : Math.min(ex.max, parseInt(v, 10));
        this.value = ex.rows[i].marks == null ? "" : ex.rows[i].marks;
        var fail = ex.rows[i].marks != null && ex.rows[i].marks < ex.pass;
        this.classList.toggle("fail", fail);
        $("[data-rem='" + i + "']").textContent = ex.rows[i].marks == null ? "" : fail ? "below pass" : ex.rows[i].marks >= ex.max * 0.85 ? "good" : "";
      });
      on("#markRows [data-i]", "keydown", function (e) {
        if (e.key === "Enter") { e.preventDefault(); var next = $("[data-i='" + (+this.getAttribute("data-i") + 1) + "']"); if (next && !next.disabled) next.focus(); }
      });
      on("#markRows [data-ab]", "change", function () {
        var i = +this.getAttribute("data-ab"); ex.rows[i].absent = this.checked; if (this.checked) ex.rows[i].marks = null; drawRows();
      });
    }
    function drawReport() {
      var rc = DB.reportCard;
      $("#reportCard").innerHTML =
        '<div class="report-card mt-2"><div class="rc-head"><b style="letter-spacing:.05em">GREENFIELD SCHOOL</b><div class="text-muted" style="font-size:11px">' + esc(rc.term) + "</div></div>" +
        "<div style='font-size:12px;margin-bottom:6px'><b>" + esc(rc.student) + "</b> · " + esc(rc.cls) + "</div>" +
        '<table class="table" style="font-size:12px"><thead><tr><th>Subject</th><th class="num">Marks</th><th>Grade</th></tr></thead><tbody>' +
        rc.subjects.map(function (s) { return "<tr><td>" + esc(s.subject) + "</td><td class='num'>" + s.marks + "/100</td><td>" + esc(s.grade) + "</td></tr>"; }).join("") +
        "</tbody></table><div style='font-size:12px;margin-top:8px'>Attendance " + rc.attendance + "% · Remarks: <span class='hand'>" + esc(rc.remarks) + "</span></div></div>";
    }
    on("#submitMarks", "click", function () { toast("Marks submitted for verification ✓"); });
    on("#publishBtn", "click", function () { toast("Report cards published — parents notified ✓"); });
    drawRows(); drawReport();
  }

  /* ---- Onboarding wizard ----------------------------------------------- */
  function viewOnboarding(c) {
    var ob = DB.onboarding;
    function stepper() {
      return '<div class="flex gap-1 wrap" style="align-items:center;margin:14px 0 20px">' + ob.steps.map(function (s, i) {
        var done = i < state.onboardStep, cur = i === state.onboardStep;
        var cls = done ? "tag tag-accent" : cur ? "chip on" : "chip";
        return '<span class="' + cls + '">' + (i + 1) + " " + esc(s) + (done ? " ✓" : "") + "</span>" + (i < ob.steps.length - 1 ? '<span style="width:14px;border-top:1.5px ' + (i < state.onboardStep ? "solid" : "dashed") + ' var(--color-neutral-400)"></span>' : "");
      }).join("") + "</div>";
    }
    function stepBody() {
      var s = ob.steps[state.onboardStep];
      if (s === "Classes") {
        return '<div class="grid cols-2e"><div><h4>Your terminology</h4>' +
          '<div style="font-size:14px">We call classes: ' + termChips(["Class", "Grade", "Standard"], "onboardTerm") + "</div>" +
          '<div class="mt-2" style="font-size:14px">Sections: ' + termChips(["Section", "Division", "Batch"], "onboardSectionTerm") + "</div>" +
          '<h4 class="mt-4">Quick structure — pick a preset, then edit</h4><div class="flex gap-1 wrap" id="presets">' +
          ob.presets.map(function (p) { return '<span class="chip ' + (state.onboardPreset === p ? "on" : "") + '" data-p="' + esc(p) + '">' + esc(p) + "</span>"; }).join("") + "</div></div>" +
          '<div class="card"><b>Preview</b><div class="text-muted mt-2" style="font-size:13px;line-height:1.7">' + ob.preview.map(esc).join("<br>") + ' <span class="hand">streams ✓</span></div></div></div>';
      }
      return '<div class="card"><h4>' + esc(s) + '</h4><p class="text-muted">This step is fully skippable — the school is usable after step 3. Configure ' + esc(s.toLowerCase()) + " now or come back later.</p></div>";
    }
    function termChips(opts, key) {
      return opts.map(function (o) { return '<span class="chip ' + (state[key] === o ? "on" : "") + '" data-term="' + key + '" data-val="' + esc(o) + '">' + esc(o) + "</span>"; }).join(" ");
    }
    function draw() {
      c.innerHTML =
        '<div class="card" style="max-width:820px"><h3>Set up ' + esc(DB.school.name) + "</h3>" + stepper() + stepBody() +
        '<div class="flex mt-4" style="align-items:center">' +
          '<button class="btn btn-secondary btn-sm" id="obBack" ' + (state.onboardStep === 0 ? "disabled" : "") + ">← Back</button>" +
          '<div class="spacer" style="flex:1"></div>' +
          '<button class="btn btn-ghost btn-sm" id="obSkip">Skip for now</button>' +
          '<button class="btn btn-primary btn-sm" id="obNext">Save &amp; continue</button>' +
        "</div><p class='hand' style='margin-top:12px'>Every step skippable — school is usable after step 3.</p></div>";
      on("[data-term]", "click", function () { state[this.getAttribute("data-term")] = this.getAttribute("data-val"); draw(); });
      on("#presets .chip", "click", function () { state.onboardPreset = this.getAttribute("data-p"); draw(); });
      on("#obBack", "click", function () { if (state.onboardStep > 0) { state.onboardStep--; draw(); } });
      on("#obNext", "click", function () { if (state.onboardStep < ob.steps.length - 1) { state.onboardStep++; draw(); } else { toast("School setup complete 🎉"); go("#/admin/dashboard"); } });
      on("#obSkip", "click", function () { if (state.onboardStep < ob.steps.length - 1) { state.onboardStep++; draw(); } });
    }
    draw();
  }

  /* ---- Attendance (admin summary) -------------------------------------- */
  function viewAttendance(c) {
    var classes = [["X-A", 96], ["X-B", 92], ["VIII-B", 88], ["VII-C", null], ["VI-B", 97], ["III-A", 99]];
    c.innerHTML =
      '<div class="kpi-row"><div class="kpi"><div class="val acc">93%</div><div class="lbl">School attendance today</div></div>' +
        '<div class="kpi"><div class="val">' + DB.kpis.staffAbsent + '</div><div class="lbl">Staff absent</div></div>' +
        '<div class="kpi"><div class="val acc2">1</div><div class="lbl">Classes not marked</div></div></div>' +
      '<div class="card" style="padding:0;overflow-x:auto"><table class="table"><thead><tr><th>Class</th><th class="num">Attendance</th><th>Status</th><th></th></tr></thead><tbody>' +
      classes.map(function (r) {
        var marked = r[1] != null;
        return "<tr><td><b>" + esc(r[0]) + "</b></td><td class='num'>" + (marked ? r[1] + "%" : "—") + "</td>" +
          "<td>" + (marked ? '<span class="tag tag-ok">Marked</span>' : '<span class="tag tag-danger">Pending</span>') + "</td>" +
          "<td class='num'>" + (marked ? "<button class='btn btn-sm btn-secondary'>View</button>" : "<button class='btn btn-sm btn-primary' data-remind='" + esc(r[0]) + "'>Remind teacher</button>") + "</td></tr>";
      }).join("") + "</tbody></table></div>";
    on("[data-remind]", "click", function () { toast("Reminder sent for " + this.getAttribute("data-remind")); });
  }

  /* ---- Timetable ------------------------------------------------------- */
  function viewTimetable(c) {
    var periods = ["P1 8:00", "P2 8:50", "P3 9:40", "P4 10:50", "P5 11:40", "P6 12:30"];
    var days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
    var subj = ["Math", "Science", "English", "Social", "Hindi", "PE", "Art", "Library"];
    c.innerHTML =
      '<div class="toolbar"><select class="input" style="width:auto"><option>Class X-A</option><option>Class VIII-B</option></select><span class="tag tag-accent">Weekly grid</span></div>' +
      '<div class="card" style="padding:0;overflow-x:auto"><table class="table"><thead><tr><th>Period</th>' + days.map(function (d) { return "<th>" + d + "</th>"; }).join("") + "</tr></thead><tbody>" +
      periods.map(function (p, pi) {
        return "<tr><td class='text-muted'>" + esc(p) + "</td>" + days.map(function (d, di) {
          return "<td><b>" + subj[(pi + di) % subj.length] + "</b></td>";
        }).join("") + "</tr>";
      }).join("") + "</tbody></table></div><p class='hand' style='margin-top:10px'>Drag-and-drop period swaps & clash detection would live here.</p>";
  }

  /* ---- Notices --------------------------------------------------------- */
  function viewNotices(c) {
    var notices = [
      { t: "Parent–Teacher Meeting", d: "Sat 26 Jul, 9am", to: "All parents · X, IX", read: "210 unread", tone: "accent-2" },
      { t: "Fee reminder — Q2 dues", d: "Due 10 Jul", to: "Parents with pending dues", read: "sent 148", tone: "accent" },
      { t: "Independence Day holiday", d: "15 Aug", to: "Everyone", read: "acknowledged 1,020", tone: "neutral" },
    ];
    c.innerHTML =
      '<div class="page-head"><h3 style="margin:0">Notices &amp; circulars</h3><div class="spacer"></div><button class="btn btn-primary btn-sm">' + icon("plus", 15) + " Compose notice</button></div>" +
      notices.map(function (n) {
        return '<div class="task-item"><span class="tag tag-' + n.tone + '">' + esc(n.d) + '</span><div class="grow"><b>' + esc(n.t) + "</b><div class='text-muted' style='font-size:12.5px'>To: " + esc(n.to) + " · " + esc(n.read) + "</div></div>" +
          '<button class="btn btn-sm btn-secondary">Resend</button></div>';
      }).join("");
  }

  /* ---- Reports --------------------------------------------------------- */
  function viewReports(c) {
    var reports = [
      ["Fee collection", "Daily / monthly, by head, by class", "fees"],
      ["Defaulters list", "Dues by ageing bucket, exportable", "fees"],
      ["Attendance register", "Monthly per class + shortfall flags", "attendance"],
      ["Exam results", "Class-wise, subject-wise, toppers", "exams"],
      ["Admission funnel", "Enquiry → confirmed conversion", "admissions"],
      ["Staff attendance", "Payroll-ready monthly summary", "students"],
    ];
    c.innerHTML =
      '<div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(240px,1fr))">' +
      reports.map(function (r) {
        return '<div class="card"><div class="flex gap-2" style="align-items:center"><span class="ic acc">' + icon(r[2], 22) + "</span><b>" + esc(r[0]) + "</b></div>" +
          "<p class='text-muted' style='font-size:13px;margin:8px 0'>" + esc(r[1]) + "</p><button class='btn btn-secondary btn-sm'>Run report</button></div>";
      }).join("") + "</div>";
    on(".card .btn", "click", function () { toast("Generating report…"); });
  }

  /* =====================================================================
     PLATFORM SUPER-ADMIN
     ===================================================================== */
  function renderPlatform() {
    var p = DB.platform;
    root.innerHTML =
      '<div class="app">' +
        '<aside class="sidebar" id="pfSidebar"><div class="sidebar-brand"><span class="mark" style="background:var(--color-accent-2)">S</span><span>SMS Cloud</span></div>' +
          '<nav class="sidebar-nav">' +
          ['Tenants', 'Plans', 'Billing', 'Announcements', 'Errors', 'Support access'].map(function (x, i) {
            return '<a class="nav-item ' + (i === 0 ? "on" : "") + '" href="#/platform">' + '<span class="ic">' + icon(i === 0 ? "platform" : "reports") + "</span>" + x + "</a>";
          }).join("") + "</nav>" +
          '<div class="sidebar-foot"><a href="#/">← All roles</a></div></aside>' +
        '<div class="main"><header class="topbar"><button class="btn btn-icon btn-ghost menu-btn" id="pfMenu">' + icon("menu") + "</button><h1>Platform admin</h1>" +
          '<div class="spacer"></div><button class="btn btn-primary btn-sm">' + icon("plus", 15) + ' Onboard school</button><div class="avatar" style="background:var(--color-accent-2-800)">PA</div></header>' +
          '<div class="content">' +
            '<div class="kpi-row">' +
              '<div class="kpi"><div class="val">' + p.kpis.activeSchools + '</div><div class="lbl">Active schools</div></div>' +
              '<div class="kpi"><div class="val">' + p.kpis.onTrial + '</div><div class="lbl">On trial</div></div>' +
              '<div class="kpi"><div class="val acc2">' + p.kpis.overdue + '</div><div class="lbl">Payment overdue</div></div>' +
              '<div class="kpi"><div class="val">' + p.kpis.mrr + '</div><div class="lbl">MRR</div></div>' +
            "</div>" +
            '<div class="card" style="padding:0;overflow-x:auto"><table class="table"><thead><tr><th>School</th><th>Plan</th><th>Students</th><th>Usage</th><th>Status</th><th></th></tr></thead><tbody>' +
            p.tenants.map(function (t) {
              return "<tr><td><b>" + esc(t.name) + "</b><div class='text-muted' style='font-size:11.5px'>" + esc(t.meta) + "</div></td>" +
                "<td>" + esc(t.plan) + "</td><td>" + esc(t.students) + "</td>" +
                "<td><div style='height:6px;width:80px;background:var(--color-neutral-300);border-radius:6px;overflow:hidden'><div style='height:6px;width:" + t.usage + "%;background:var(--color-accent)'></div></div></td>" +
                "<td><span class='tag tag-" + (t.tone === "danger" ? "danger" : t.tone === "accent" ? "outline" : "neutral") + "'>" + esc(t.status) + "</span></td>" +
                "<td class='num'><button class='btn btn-sm btn-secondary' data-tenant='" + esc(t.name) + "'>⋯</button></td></tr>";
            }).join("") + "</tbody></table></div>" +
            "<p class='hand' style='margin-top:10px'>Row ⋯ → plan limits, SMS / WhatsApp credits, support-access-with-consent, suspend.</p>" +
          "</div></div></div>";
    on("#pfMenu", "click", function () { $("#pfSidebar").classList.toggle("open"); });
    on("[data-tenant]", "click", function () {
      var name = this.getAttribute("data-tenant");
      dialog("<h3>" + esc(name) + '</h3><ul class="feed">' +
        '<li><span class="dot acc"></span>Plan limits &amp; seats</li>' +
        '<li><span class="dot acc"></span>SMS / WhatsApp credits</li>' +
        '<li><span class="dot"></span>Support access (with consent)</li>' +
        '<li><span class="dot acc2"></span>Suspend tenant</li></ul>' +
        '<div class="dialog-actions"><button class="btn btn-secondary" data-dc>Close</button></div>');
      on("[data-dc]", "click", closeDialog);
    });
    document.title = "SMS Cloud · Platform";
  }

  /* =====================================================================
     TEACHER (mobile)
     ===================================================================== */
  function renderTeacher(view) {
    var t = DB.teacher;
    var tabs = [{ k: "home", l: "Home", ic: "🏠" }, { k: "classes", l: "Classes", ic: "📚" }, { k: "homework", l: "Homework", ic: "📝" }, { k: "notices", l: "Notices", ic: "🔔" }, { k: "me", l: "Me", ic: "🙂" }];
    var body = view === "attendance" ? teacherAttendance() : teacherHome();
    var head = view === "attendance"
      ? '<button class="btn btn-icon btn-ghost" onclick="location.hash=\'#/teacher/home\'">' + icon("chevron", 18) + '</button><span class="m-title">VIII-B · Today</span><span class="tag tag-neutral" id="attCount"></span>'
      : '<div class="avatar" style="width:32px;height:32px">' + esc(t.initials) + '</div><span class="m-title">Hi, ' + esc(t.name) + '</span><span class="chip">🔔 ' + t.notifications + "</span>";
    root.innerHTML = mobileFrame(head, body, tabs, view === "attendance" ? "classes" : "home");
    if (view === "attendance") initTeacherAttendance();
    else on(".m-body [data-goatt]", "click", function () { go("#/teacher/attendance"); });
    on(".m-tabbar .t", "click", function () { var k = this.getAttribute("data-tab"); if (k === "classes") go("#/teacher/attendance"); else go("#/teacher/home"); });
    document.title = "Teacher · Greenfield";
  }
  function mobileFrame(head, body, tabs, active) {
    return '<div class="mobile-stage"><div style="position:absolute;top:16px;left:20px"><a href="#/" style="font-size:13px">← All roles</a></div>' +
      '<div class="phone"><div class="phone-notch"></div>' +
      '<div class="m-head">' + head + "</div>" +
      '<div class="m-body">' + body + "</div>" +
      '<div class="m-tabbar">' + tabs.map(function (tb) { return '<div class="t ' + (tb.k === active ? "on" : "") + '" data-tab="' + tb.k + '"><span class="tic">' + tb.ic + "</span>" + esc(tb.l) + "</div>"; }).join("") + "</div>" +
      "</div></div>";
  }
  function teacherHome() {
    var t = DB.teacher;
    return '<div class="m-card now"><b>Now · ' + esc(t.now.period) + "</b><br>" + esc(t.now.subject + " · " + t.now.cls + " · " + t.now.room) +
      '<div class="mt-2"><button class="btn btn-primary btn-sm" data-goatt>' + icon("attendance", 15) + " Mark attendance</button></div></div>" +
      '<div class="tile-row"><div class="tile"><span class="ti">📋</span>Homework</div><div class="tile"><span class="ti">✏️</span>Marks</div><div class="tile"><span class="ti">🗓️</span>Timetable</div></div>' +
      '<h5 style="margin:14px 0 8px">Today</h5>' +
      t.today.map(function (r) { return '<div class="m-card" style="padding:9px 11px;margin-bottom:6px">' + esc(r.p + " · ") + (r.flag ? '<span class="acc2">' + esc(r.subject) + "</span>" : esc(r.subject)) + " · " + esc(r.cls) + "</div>"; }).join("") +
      '<div class="m-card" style="padding:9px 11px;background:var(--color-surface)">Marks due: ' + esc(t.marksDue) + "</div>" +
      '<h5 style="margin:14px 0 8px">Pending</h5>' +
      '<div class="m-card" style="padding:10px 11px"><div class="between"><span>' + t.leaveRequests + " leave requests from parents</span><button class='btn btn-sm btn-secondary'>Review</button></div></div>";
  }
  function teacherAttendance() {
    var t = DB.teacher;
    return '<div class="flex gap-1 mb-2" style="margin-bottom:10px"><span class="chip on">All present</span><span class="chip">Period-wise</span></div>' +
      '<div id="attList">' + t.roster.map(function (r, i) {
        return '<div class="att-row ' + (r.flag ? "flag" : "") + '" data-i="' + i + '"><div class="ava">' + r.roll + "</div>" +
          '<span style="flex:1">' + esc(r.name) + '</span><span class="status-pill status-' + r.status + '" data-cycle="' + i + '">' + r.status + "</span></div>" +
          (r.flag ? '<div class="hand" style="font-size:12px;padding:0 4px 6px">' + esc(r.flag) + "</div>" : "");
      }).join("") + "</div>" +
      '<p class="hand" style="font-size:12px">Tap a chip to cycle P → A → L → ½ · 46px rows for one-thumb use.</p>' +
      '<button class="btn btn-primary btn-block" id="attSubmit">Submit — locks at 10:00</button>';
  }
  function initTeacherAttendance() {
    var t = DB.teacher; var cycle = ["P", "A", "L", "H"];
    function count() { var p = t.roster.filter(function (r) { return r.status === "P"; }).length; var el = $("#attCount"); if (el) el.textContent = p + "/" + t.roster.length; }
    count();
    on("[data-cycle]", "click", function () {
      var i = +this.getAttribute("data-cycle");
      var next = cycle[(cycle.indexOf(t.roster[i].status) + 1) % cycle.length];
      t.roster[i].status = next;
      this.className = "status-pill status-" + next; this.textContent = next; count();
    });
    on("#attSubmit", "click", function () {
      var absent = t.roster.filter(function (r) { return r.status === "A"; }).length;
      toast("Attendance submitted ✓ " + absent + " absent · parents alerted");
      setTimeout(function () { go("#/teacher/home"); }, 700);
    });
  }

  /* =====================================================================
     PARENT (mobile)
     ===================================================================== */
  function renderParent() {
    var p = DB.parent;
    var tabs = [{ k: "home", l: "Home", ic: "🏠" }, { k: "fees", l: "Fees", ic: "💳" }, { k: "homework", l: "Homework", ic: "📝" }, { k: "results", l: "Results", ic: "📊" }, { k: "more", l: "More", ic: "⋯" }];
    var head = '<span class="m-title">' + esc(p.family) + '</span><span class="chip">🔔 ' + p.notifications + "</span>";
    root.innerHTML = mobileFrame(head, parentHome(), tabs, "home");
    initParent();
    document.title = "Parent · Greenfield";
  }
  function parentHome() {
    var p = DB.parent, ch = p.children[state.parentChild];
    return '<div class="child-tabs" id="childTabs">' + p.children.map(function (c, i) {
      return '<span class="chip ' + (i === state.parentChild ? "on" : "") + '" data-child="' + i + '">' + esc(c.name + " · " + c.cls) + "</span>";
    }).join("") + "</div>" +
      (ch.dues ? '<div class="m-card alert"><b class="acc2">Fee due ' + money(ch.dues) + '</b> · was due ' + esc(ch.dueDate) +
        '<div class="mt-2 flex gap-2"><button class="btn btn-primary btn-sm" id="payBtn">Pay via UPI</button><button class="btn btn-secondary btn-sm">Receipts</button></div></div>'
        : '<div class="m-card"><b class="ok">Fees clear ✓</b> · no dues for ' + esc(ch.name) + "</div>") +
      '<div class="m-card"><b>Today</b> · ' + (ch.presentToday ? '<span class="ok">Present ✓</span> · reached ' + esc(ch.reached) : '<span class="acc2">Absent</span>') + "</div>" +
      '<div class="m-card"><b>Homework (' + ch.homework.length + ")</b>" + ch.homework.map(function (h) {
        return "<div style='font-size:13px;margin-top:4px'>" + esc(h.subject) + ": " + esc(h.task) + " — " + (h.overdue ? '<span class="acc2">' + esc(h.when) + "</span>" : esc(h.when)) + "</div>";
      }).join("") + "</div>" +
      '<div class="m-card"><div class="between"><span><b>Notice</b> · ' + esc(ch.notice) + '</span><span class="chip">Acknowledge</span></div></div>' +
      '<div class="m-card"><div class="between"><span><b>Result</b> · ' + esc(ch.result) + "</span><button class='btn btn-sm btn-secondary'>View</button></div></div>" +
      '<div class="flex gap-1 wrap" style="margin-top:4px"><span class="chip">Apply leave</span><span class="chip">Calendar</span><span class="chip">Support</span></div>';
  }
  function initParent() {
    on("#childTabs [data-child]", "click", function () {
      state.parentChild = +this.getAttribute("data-child");
      $(".m-body").innerHTML = parentHome(); initParent();
    });
    on("#payBtn", "click", function () {
      var ch = DB.parent.children[state.parentChild];
      dialog('<h3>Pay fees</h3><p class="text-muted">' + esc(ch.name + " · " + ch.cls) + '</p><div class="between" style="padding:8px 0;border-top:1px solid var(--color-divider);border-bottom:1px solid var(--color-divider)"><span>Amount due</span><b style="font-size:20px">' + money(ch.dues) + "</b></div>" +
        '<div class="flex gap-1 wrap mt-3"><span class="chip on">UPI</span><span class="chip">Card</span><span class="chip">Netbanking</span></div>' +
        '<div class="dialog-actions"><button class="btn btn-secondary" data-dc>Cancel</button><button class="btn btn-primary" id="payNow">Pay ' + money(ch.dues) + "</button></div>");
      on("[data-dc]", "click", closeDialog);
      on("#payNow", "click", function () {
        ch.dues = 0; closeDialog(); toast("Payment successful ✓ receipt sent"); $(".m-body").innerHTML = parentHome(); initParent();
      });
    });
  }

  /* ---- boot ------------------------------------------------------------ */
  render();
})();
