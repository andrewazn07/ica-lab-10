/* =========================================================
   Student 360 - script.js (loaded on every page)
   Part 0: shared code used by all features
   Builds the menu drawer so every page is reachable.
   ========================================================= */

// All features and their pages, used to build the menu
const FEATURES = [
  { name: "1. Learning Intelligence", owner: "Hana Mohammed", pages: [
    ["learning-intelligence.html", "Overview"],
    ["topic-understanding.html", "Topic Understanding"],
    ["class-understanding.html", "Class Understanding"] ] },
  { name: "2. Performance Report", owner: "Nour Ahmed", pages: [
    ["performance-report.html", "Overview"],
    ["my-performance-report.html", "My Performance Report"],
    ["generate-reports.html", "Generate Reports"] ] },
  { name: "3. Assignment Feedback", owner: "Maryam Hussam", pages: [
    ["assignment-feedback.html", "Overview"],
    ["my-assignment-feedback.html", "Assignment Feedback"],
    ["common-mistakes.html", "Common Mistakes"] ] },
  { name: "4. Wellbeing Check", owner: "Lujain Amr", pages: [
    ["wellbeing-check.html", "Overview"],
    ["my-wellbeing.html", "Wellbeing Check"],
    ["student-alerts.html", "Student Alerts"] ] },
  { name: "5. Tutor and Peer Support", owner: "Andrew Ayman", pages: [
    ["tutor-support.html", "Overview"],
    ["find-tutor.html", "Find a Tutor"],
    ["support-requests.html", "Support Requests"] ] },
  { name: "6. Exam Reminders", owner: "Salma Kafafy", pages: [
    ["exam-reminders.html", "Overview"],
    ["quiz-reminders.html", "Quiz and Exam Reminders"],
    ["assignment-deadlines.html", "Assignment Deadlines"] ] },
  { name: "7. Study Groups", owner: "Ahmed Hossam", pages: [
    ["study-groups.html", "Overview"],
    ["create-study-group.html", "Create Study Group"],
    ["join-study-groups.html", "Join Study Groups"] ] },
  { name: "8. Personalized Learning", owner: "Omar Elsheikh", pages: [
    ["personalized-learning.html", "Overview"],
    ["study-plan.html", "My Study Plan"],
    ["recommended-materials.html", "Recommended Materials"] ] }
];

// Pages inside /pages/ need "../" to reach the home page; index.html does not
const inPagesFolder = window.location.pathname.includes("/pages/");
const homeLink = inPagesFolder ? "../index.html" : "index.html";
const pagesLink = inPagesFolder ? "" : "pages/";
const currentFile = window.location.pathname.split("/").pop() || "index.html";

function buildMenu() {
  const menuBtn = document.getElementById("menuBtn");
  if (!menuBtn) return;

  // Dark background behind the drawer
  const backdrop = document.createElement("div");
  backdrop.className = "drawer-backdrop hidden";

  // The drawer itself
  const drawer = document.createElement("nav");
  drawer.className = "drawer hidden";

  let html = "<h2>Student 360</h2>";
  html += `<a href="${homeLink}">🏠 Home</a>`;
  FEATURES.forEach(function (feature) {
    feature.pages.forEach(function (page, index) {
      const isCurrent = page[0] === currentFile ? " current" : "";
      const label = index === 0 ? feature.name : page[1];
      const cls = index === 0 ? "" : "sub";
      html += `<a class="${cls}${isCurrent}" href="${pagesLink}${page[0]}">${label}</a>`;
    });
  });
  drawer.innerHTML = html;

  document.body.appendChild(backdrop);
  document.body.appendChild(drawer);

  function toggleMenu() {
    drawer.classList.toggle("hidden");
    backdrop.classList.toggle("hidden");
  }
  menuBtn.addEventListener("click", toggleMenu);
  backdrop.addEventListener("click", toggleMenu);

  // Close the menu with the Escape key
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !drawer.classList.contains("hidden")) toggleMenu();
  });
}

// Small helper used by many pages: show one message and hide it after a while
function showMessage(element, text, type) {
  element.textContent = text;
  element.className = "msg " + type;
  clearTimeout(element.timer);
  element.timer = setTimeout(function () {
    element.classList.add("hidden");
  }, 4000);
}

// Draws a simple line chart inside an <svg> element
// values = numbers between 0 and max, labels = text under each point
function drawLineChart(svg, values, labels, max) {
  const width = 300, height = 120, pad = 20;
  svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
  const stepX = (width - pad * 2) / Math.max(values.length - 1, 1);

  const points = values.map(function (value, i) {
    const x = pad + i * stepX;
    const y = height - pad - (value / max) * (height - pad * 2);
    return [x, y];
  });

  let html = `<polyline fill="none" stroke="#0b5cff" stroke-width="2"
               points="${points.map(p => p.join(",")).join(" ")}" />`;
  points.forEach(function (p, i) {
    html += `<circle cx="${p[0]}" cy="${p[1]}" r="3.5" fill="#0b5cff" />`;
    if (labels[i]) html += `<text x="${p[0]}" y="${height - 4}" font-size="9" text-anchor="middle">${labels[i]}</text>`;
  });
  svg.innerHTML = html;
}

// Overview pages: "View as" chips show only the sections for that role
function setupRoleFilter() {
  const chips = document.querySelectorAll(".role-filter .chip");
  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      chips.forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
      const role = chip.dataset.role;
      document.querySelectorAll(".item[data-role]").forEach(function (item) {
        item.classList.toggle("hidden", role !== "all" && item.dataset.role !== role);
      });
    });
  });
}

buildMenu();
setupRoleFilter();


// Each part below only runs on its own feature's pages
function onPages(list) {
  return list.includes(currentFile);
}


/* =========================================================
   Part H: Home page - Team 10
   ========================================================= */
if (onPages(["index.html"])) {
  /* Home page - Team 10 */

  // ----- 1. Greeting with the student's name -----
  const greeting = document.getElementById("greeting");
  const nameForm = document.getElementById("nameForm");
  const nameInput = document.getElementById("nameInput");
  const nameMsg = document.getElementById("nameMsg");

  // Show the saved name if there is one
  const savedName = localStorage.getItem("studentName");
  if (savedName) greeting.textContent = "Hi, " + savedName;

  document.getElementById("editName").addEventListener("click", function (e) {
    e.preventDefault();                 // stop the link from jumping to the top
    nameForm.classList.toggle("hidden");
    nameInput.focus();
  });

  document.getElementById("saveName").addEventListener("click", function () {
    const name = nameInput.value.trim();
    if (name === "") {
      showMessage(nameMsg, "Name cannot be empty", "error");
      return;
    }
    localStorage.setItem("studentName", name);
    greeting.textContent = "Hi, " + name;
    nameForm.classList.add("hidden");
  });

  // ----- 2. Search box filters the feature tiles -----
  const search = document.getElementById("search");
  const tiles = document.querySelectorAll(".tile");
  const noResults = document.getElementById("noResults");

  search.addEventListener("input", function () {
    const text = search.value.toLowerCase();
    let shown = 0;
    tiles.forEach(function (tile) {
      const match = tile.textContent.toLowerCase().includes(text);
      tile.classList.toggle("hidden", !match);
      if (match) shown++;
    });
    noResults.classList.toggle("hidden", shown > 0);
  });
}


/* =========================================================
   Part 1: Feature 1 - Learning Intelligence - Hana Mohammed (19001505)
   ========================================================= */
if (onPages(["learning-intelligence.html", "topic-understanding.html", "class-understanding.html"])) {
  /* Feature 1 - Learning Intelligence - Hana Mohammed (19001505) */

  // Returns the HTML for one progress bar
  function barHTML(name, percent, isWeak) {
    return `
      <div class="bar-row">
        <div class="bar-label"><span>${name}</span><span>${percent}%</span></div>
        <div class="bar"><div class="fill ${isWeak ? "red" : ""}" style="width:${percent}%"></div></div>
      </div>`;
  }

  // ---------- Page: Topic Understanding (student) ----------
  const course = document.getElementById("course");
  if (course) {
    // Scores for each course. "nodata" and "error" show the special messages.
    const studentData = {
      math: { strengths: [["Functions", 75], ["Algebra", 85]], weak: [["Calculus", 35], ["Probability", 25]] },
      cs: { strengths: [["Variables", 90], ["Loops", 80]], weak: [["Recursion", 40], ["Pointers", 30]] },
      bio: "nodata",
      phys: "error"
    };

    const results = document.getElementById("results");
    const msg = document.getElementById("msg");
    const empty = document.getElementById("empty");

    course.addEventListener("change", function () {
      const data = studentData[course.value];
      results.classList.add("hidden");
      msg.classList.add("hidden");
      empty.classList.toggle("hidden", course.value !== "");

      if (!data) return;                       // nothing chosen
      if (data === "nodata") {
        showMessage(msg, "Not enough assessment data yet", "warn");
        return;
      }
      if (data === "error") {
        showMessage(msg, "Error: course unavailable", "error");
        return;
      }

      document.getElementById("strengths").innerHTML =
        data.strengths.map(t => barHTML(t[0], t[1], false)).join("");
      document.getElementById("weak").innerHTML =
        data.weak.map(t => barHTML(t[0], t[1], true)).join("");
      results.classList.remove("hidden");
    });
  }

  // ---------- Page: Class Understanding (teacher) ----------
  const assigned = document.getElementById("assigned");
  if (assigned) {
    const classData = {
      ds: {
        topics: [["Arrays", 60], ["Recursion", 45], ["Pointers", 25], ["Sorting", 65]],
        students: [["Student one", "Pointers", 30], ["Student two", "Recursion", 40]]
      },
      math: {
        topics: [["Limits", 55], ["Derivatives", 70], ["Integrals", 48]],
        students: [["Student three", "Integrals", 35]]
      },
      bio: "denied"
    };

    const area = document.getElementById("classResults");
    const msg = document.getElementById("msg");
    const empty = document.getElementById("empty");

    assigned.addEventListener("change", function () {
      const data = classData[assigned.value];
      area.classList.add("hidden");
      msg.classList.add("hidden");
      empty.classList.toggle("hidden", assigned.value !== "");

      if (!data) return;
      if (data === "denied") {
        showMessage(msg, "Access denied: course not assigned", "error");
        return;
      }

      // Topics under 50% are shown in red
      document.getElementById("topicBars").innerHTML =
        data.topics.map(t => barHTML(t[0], t[1], t[1] < 50)).join("");

      document.getElementById("studentList").innerHTML = data.students.map(s => `
        <div class="item">
          <div class="circle"></div>
          <div class="text"><b>${s[0]}</b><small>${s[1]}: ${s[2]}%</small></div>
        </div>`).join("");

      area.classList.remove("hidden");
    });
  }
}


/* =========================================================
   Part 2: Feature 2 - Performance Report - Nour Ahmed (19004352)
   ========================================================= */
if (onPages(["performance-report.html", "my-performance-report.html", "generate-reports.html"])) {
  /* Feature 2 - Performance Report - Nour Ahmed (19004352) */

  // Saves some text as a file on the user's computer
  function downloadFile(fileName, text, type) {
    const blob = new Blob([text], { type: type });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = fileName;
    link.click();
    URL.revokeObjectURL(link.href);
  }

  // ---------- Page: My Performance Report ----------
  const semester = document.getElementById("semester");
  if (semester) {
    const reports = {
      fall: {
        gpa: 3.4, attendance: 92,
        grades: [["Calculus", 90], ["Physics", 58], ["Algebra", 72], ["English", 92]],
        progress: [62, 70, 68, 78],
        weak: [["Physics - Forces", 58], ["Algebra - Matrices", 72]]
      },
      spring: {
        gpa: 3.1, attendance: 88,
        grades: [["Calculus", 75], ["Physics", 66], ["Algebra", 80], ["English", 85]],
        progress: [55, 60, 72, 74],
        weak: [["Physics - Motion", 66], ["Calculus - Limits", 75]]
      }
    };

    function showReport() {
      const r = reports[semester.value];
      document.getElementById("gpa").textContent = r.gpa;
      document.getElementById("attendance").textContent = r.attendance + "%";

      // Bar chart: under 60 is red (low), under 80 is yellow (mid)
      document.getElementById("gradesChart").innerHTML = r.grades.map(g => {
        const level = g[1] < 60 ? "low" : g[1] < 80 ? "mid" : "";
        return `<div class="col"><em>${g[1]}%</em><div class="${level}" style="height:${g[1]}%"></div><span>${g[0]}</span></div>`;
      }).join("");

      drawLineChart(document.getElementById("progressChart"), r.progress, ["Sep", "Oct", "Nov", "Dec"], 100);

      document.getElementById("weakAreas").innerHTML = r.weak.map(w => {
        const fail = w[1] < 60;
        return `
          <div class="item">
            <div class="circle"></div>
            <div class="text"><b>${w[0]}</b><small>Grade ${w[1]}%</small></div>
            <span class="tag ${fail ? "high" : "med"}">${fail ? "Fail" : "Avg"}</span>
          </div>`;
      }).join("");
    }

    semester.addEventListener("change", showReport);
    showReport();

    document.getElementById("downloadBtn").addEventListener("click", function () {
      const r = reports[semester.value];
      let text = `Student 360 - Performance Report (${semester.options[semester.selectedIndex].text})\n`;
      text += `GPA: ${r.gpa}\nAttendance: ${r.attendance}%\n\nGrades:\n`;
      r.grades.forEach(g => { text += `- ${g[0]}: ${g[1]}%\n`; });
      downloadFile("performance-report.txt", text, "text/plain");
      showMessage(document.getElementById("msg"), "Report downloaded", "success");
    });
  }

  // ---------- Page: Generate Reports (admin) ----------
  const generateBtn = document.getElementById("generateBtn");
  if (generateBtn) {
    const students = [
      { id: "19001505", name: "Hana Mohammed", avg: 3.7, dept: "Engineering" },
      { id: "19004352", name: "Nour Ahmed", avg: 3.2, dept: "Engineering" },
      { id: "19002245", name: "Lujain Amr", avg: 2.4, dept: "Business" },
      { id: "19007149", name: "Ahmed Hossam", avg: 2.9, dept: "Engineering" },
      { id: "19004919", name: "Salma Kafafy", avg: 3.5, dept: "Business" },
      { id: "19001946", name: "Andrew Ayman", avg: 1.9, dept: "Engineering" }
    ];

    const search = document.getElementById("search");
    const dept = document.getElementById("dept");
    const msg = document.getElementById("msg");
    let shownRows = [];            // rows currently in the table (used for CSV)

    function statusOf(avg) {
      if (avg >= 3) return ["Good", "on"];
      if (avg >= 2.5) return ["Average", "med"];
      return ["At risk", "high"];
    }

    function fillTable() {
      const text = search.value.trim().toLowerCase();
      shownRows = students.filter(s =>
        (dept.value === "all" || s.dept === dept.value) &&
        (s.name.toLowerCase().includes(text) || s.id.includes(text)));

      document.getElementById("tableBody").innerHTML = shownRows.map(s => {
        const st = statusOf(s.avg);
        return `<tr><td>${s.id}</td><td>${s.name}</td><td>${s.avg}</td><td><span class="tag ${st[1]}">${st[0]}</span></td></tr>`;
      }).join("");
      document.getElementById("count").textContent = shownRows.length;
      document.getElementById("noRows").classList.toggle("hidden", shownRows.length > 0);
    }

    generateBtn.addEventListener("click", function () {
      if (document.getElementById("reportType").value !== "students") {
        showMessage(msg, "Only student reports are available for now", "warn");
        return;
      }
      fillTable();
      document.getElementById("reportArea").classList.remove("hidden");
      showMessage(msg, "Report generated", "success");
    });

    // Typing in the search box updates the table straight away
    search.addEventListener("input", function () {
      if (!document.getElementById("reportArea").classList.contains("hidden")) fillTable();
    });

    document.getElementById("csvBtn").addEventListener("click", function () {
      if (shownRows.length === 0) {
        showMessage(msg, "Nothing to export", "error");
        return;
      }
      let csv = "ID,Name,Average,Status\n";
      shownRows.forEach(s => { csv += `${s.id},${s.name},${s.avg},${statusOf(s.avg)[0]}\n`; });
      downloadFile("students-report.csv", csv, "text/csv");
    });

    // The browser's print window lets the user "Save as PDF"
    document.getElementById("pdfBtn").addEventListener("click", function () {
      window.print();
    });
  }
}


/* =========================================================
   Part 3: Feature 3 - Assignment Feedback - Maryam Hussam (19001925)
   ========================================================= */
if (onPages(["assignment-feedback.html", "my-assignment-feedback.html", "common-mistakes.html"])) {
  /* Feature 3 - Assignment Feedback - Maryam Hussam (19001925) */

  // ---------- Page: Assignment Feedback (student) ----------
  const answer = document.getElementById("answer");
  if (answer) {
    // Tap a mistake to show or hide its explanation
    document.querySelectorAll(".mistake").forEach(function (item) {
      item.addEventListener("click", function () {
        item.querySelector(".explain").classList.toggle("hidden");
      });
    });

    // Live character counter
    const charCount = document.getElementById("charCount");
    answer.addEventListener("input", function () {
      charCount.textContent = answer.value.length + " characters";
    });

    document.getElementById("resubmitBtn").addEventListener("click", function () {
      const msg = document.getElementById("msg");
      const text = answer.value.trim();

      if (text === "") {
        showMessage(msg, "Empty submission rejected", "error");
        return;
      }
      if (text.length < 20) {
        showMessage(msg, "Answer is too short (at least 20 characters)", "error");
        return;
      }

      // Submission accepted: status changes to "waiting for AI evaluation"
      document.getElementById("statusText").textContent = "Resubmitted - waiting for AI evaluation";
      const badge = document.getElementById("statusBadge");
      badge.textContent = "Pending";
      badge.className = "badge grey";
      document.getElementById("aiScore").textContent = "Pending...";
      answer.value = "";
      charCount.textContent = "0 characters";
      showMessage(msg, "Submission received. It will be evaluated soon.", "success");
    });
  }

  // ---------- Page: Common Mistakes (teacher) ----------
  const assignment = document.getElementById("assignment");
  if (assignment) {
    const mistakes = {
      a1: { list: [["Off-by-one error", 70], ["Wrong formula", 40], ["Missing edge cases", 35]],
            concepts: ["Loops", "Algebra", "Testing"] },
      a2: { list: [["Missing return value", 55], ["Wrong parameter order", 30]],
            concepts: ["Functions", "Debugging"] },
      a3: null                                         // no submissions yet
    };
    const tips = {
      Loops: "Check the start value, the stop condition and the step of every loop.",
      Algebra: "Re-derive the formula on paper before coding it.",
      Testing: "Test with an empty input, one item and many items.",
      Functions: "Every path through a function should return a value.",
      Debugging: "Print the values of your variables to find where they go wrong."
    };

    const area = document.getElementById("mistakeArea");
    const empty = document.getElementById("empty");
    const tip = document.getElementById("conceptTip");

    assignment.addEventListener("change", function () {
      const data = mistakes[assignment.value];
      tip.classList.add("hidden");

      if (assignment.value === "") {
        area.classList.add("hidden");
        empty.textContent = "Choose an assignment to see its mistakes";
        empty.classList.remove("hidden");
        return;
      }
      if (data === null) {
        area.classList.add("hidden");
        empty.textContent = "No submission available";
        empty.classList.remove("hidden");
        return;
      }

      empty.classList.add("hidden");
      document.getElementById("mistakeBars").innerHTML = data.list.map(m => `
        <div class="bar-row">
          <div class="bar-label"><span>${m[0]}</span><span>${m[1]}% of students</span></div>
          <div class="bar"><div class="fill" style="width:${m[1]}%"></div></div>
        </div>`).join("");

      const conceptBox = document.getElementById("concepts");
      conceptBox.innerHTML = data.concepts.map(c => `<button class="chip">${c}</button>`).join("");
      conceptBox.querySelectorAll(".chip").forEach(function (chip) {
        chip.addEventListener("click", function () {
          conceptBox.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
          chip.classList.add("active");
          tip.innerHTML = `<b>${chip.textContent}:</b> ${tips[chip.textContent]}`;
          tip.classList.remove("hidden");
        });
      });

      area.classList.remove("hidden");
    });
  }
}


/* =========================================================
   Part 4: Feature 4 - Wellbeing Check - Lujain Amr (19002245)
   ========================================================= */
if (onPages(["wellbeing-check.html", "my-wellbeing.html", "student-alerts.html"])) {
  /* Feature 4 - Wellbeing Check - Lujain Amr (19002245) */

  // ---------- Page: Wellbeing Check (student) ----------
  const moods = document.getElementById("moods");
  if (moods) {
    // Mood scores: 3 = good, 2 = okay, 1 = stressed. Starts with only 2 check-ins.
    const scores = [3, 2];
    const statusEl = document.getElementById("status");

    function update() {
      const labels = scores.map((s, i) => "Day " + (i + 1));
      drawLineChart(document.getElementById("trend"), scores.slice(-7), labels.slice(-7), 3);

      // Fewer than 3 check-ins: not enough data
      document.getElementById("dataWarning").classList.toggle("hidden", scores.length >= 3);

      // Average of the last 3 check-ins decides the status
      const last = scores.slice(-3);
      const average = last.reduce((a, b) => a + b, 0) / last.length;
      statusEl.textContent = average >= 2 ? "Stable" : "At risk";

      // Two "stressed" answers in a row = possible burnout
      const burnout = scores.length >= 2 && scores[scores.length - 1] === 1 && scores[scores.length - 2] === 1;
      document.getElementById("burnout").classList.toggle("hidden", !burnout);
    }

    moods.querySelectorAll(".chip").forEach(function (chip) {
      chip.addEventListener("click", function () {
        moods.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
        chip.classList.add("active");
        scores.push(Number(chip.dataset.score));
        update();
      });
    });

    document.getElementById("supportBtn").addEventListener("click", function () {
      showMessage(document.getElementById("msg"),
        "Support request sent. An advisor will contact you within 24 hours.", "success");
    });

    update();
  }

  // ---------- Page: Student Alerts (teacher) ----------
  const alertList = document.getElementById("alertList");
  if (alertList) {
    const alerts = [
      { name: "Student one", reason: "Engagement down 40%", level: "high", isNew: true, trend: [80, 70, 55, 40] },
      { name: "Student Two", reason: "Grades down 15%", level: "med", isNew: true, trend: [75, 72, 66, 60] },
      { name: "Student Three", reason: "Missed 3 sessions", level: "med", isNew: false, trend: [70, 50, 45, 50] }
    ];
    let filter = "all";
    let selected = null;

    function showAlerts() {
      const list = alerts.filter(a =>
        filter === "all" || (filter === "high" && a.level === "high") || (filter === "new" && a.isNew));

      alertList.innerHTML = list.map(a => `
        <div class="item clickable ${selected === a ? "selected" : ""}" data-name="${a.name}">
          <div class="circle"></div>
          <div class="text"><b>${a.name}</b><small>${a.reason}</small></div>
          <span class="tag ${a.level}">${a.level === "high" ? "High" : "Med"}</span>
        </div>`).join("");
      document.getElementById("noAlerts").classList.toggle("hidden", list.length > 0);

      // Clicking a student shows the details below
      alertList.querySelectorAll(".item").forEach(function (row) {
        row.addEventListener("click", function () {
          selected = alerts.find(a => a.name === row.dataset.name);
          document.getElementById("detailText").textContent = `${selected.name}: ${selected.reason}`;
          drawLineChart(document.getElementById("detailChart"), selected.trend, ["W1", "W2", "W3", "W4"], 100);
          showAlerts();
        });
      });
    }

    document.querySelectorAll("#filters .chip").forEach(function (chip) {
      chip.addEventListener("click", function () {
        document.querySelectorAll("#filters .chip").forEach(c => c.classList.remove("active"));
        chip.classList.add("active");
        filter = chip.dataset.filter;
        showAlerts();
      });
    });

    document.getElementById("contactBtn").addEventListener("click", function () {
      const msg = document.getElementById("msg");
      if (!selected) {
        showMessage(msg, "Select a student first", "error");
        return;
      }
      showMessage(msg, "Message sent to " + selected.name, "success");
    });

    showAlerts();
  }
}


/* =========================================================
   Part 5: Feature 5 - Tutor and Peer Support - Andrew Ayman (19001946)
   ========================================================= */
if (onPages(["tutor-support.html", "find-tutor.html", "support-requests.html"])) {
  /* Feature 5 - Tutor and Peer Support - Andrew Ayman (19001946) */

  // ---------- Page: Find a Tutor (student) ----------
  const tutorList = document.getElementById("tutorList");
  if (tutorList) {
    const topics = {
      Calculus: ["Limits", "Derivatives", "Integrals"],
      Physics: ["Forces", "Motion", "Energy"],
      Algebra: ["Matrices", "Equations"]
    };
    const tutors = [
      { name: "Tutor one", course: "Calculus", available: true },
      { name: "Tutor two", course: "Calculus", available: true },
      { name: "Tutor three", course: "Physics", available: true },
      { name: "Tutor four", course: "Physics", available: false },
      { name: "Tutor five", course: "Algebra", available: true }
    ];

    const course = document.getElementById("course");
    const topic = document.getElementById("topic");
    const msg = document.getElementById("msg");
    let chosenTutor = null;

    function showTutors() {
      const list = tutors.filter(t => t.course === course.value);
      if (list.length === 0) {
        tutorList.innerHTML = '<p class="hint">Choose a course to see tutors</p>';
        return;
      }
      tutorList.innerHTML = list.map(t => `
        <div class="item ${chosenTutor === t.name ? "selected" : ""}">
          <div class="circle"></div>
          <div class="text"><b>${t.name}</b><small>${t.course} - ${t.available ? "available" : "busy"}</small></div>
          ${t.available
            ? `<button class="badge" data-tutor="${t.name}">${chosenTutor === t.name ? "Selected" : "Select"}</button>`
            : '<span class="badge grey">Busy</span>'}
        </div>`).join("");

      tutorList.querySelectorAll("button[data-tutor]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          chosenTutor = btn.dataset.tutor;
          showTutors();
        });
      });
    }

    // When the course changes, fill the topic list for that course
    course.addEventListener("change", function () {
      chosenTutor = null;
      topic.innerHTML = '<option value="">Choose a topic</option>';
      (topics[course.value] || []).forEach(function (t) {
        topic.innerHTML += `<option value="${t}">${t}</option>`;
      });
      topic.disabled = course.value === "";
      showTutors();
    });

    document.getElementById("sendBtn").addEventListener("click", function () {
      if (course.value === "") return showMessage(msg, "Please select a course", "error");
      if (topic.value === "") return showMessage(msg, "Please select a topic", "error");
      if (!chosenTutor) return showMessage(msg, "Please choose a tutor", "error");
      showMessage(msg, `Request sent to ${chosenTutor} for ${course.value} - ${topic.value}`, "success");
    });
  }

  // ---------- Page: Support Requests (tutor / teacher) ----------
  const requestList = document.getElementById("requestList");
  if (requestList) {
    let requests = [
      { student: "Student one", course: "Calculus", topic: "Limits", urgent: true, isNew: true },
      { student: "Student Two", course: "Physics", topic: "Forces", urgent: false, isNew: true },
      { student: "Student Three", course: "Algebra", topic: "Matrices", urgent: false, isNew: false }
    ];
    let filter = "all";
    let selected = null;

    function showDetails() {
      document.getElementById("dStudent").textContent = selected ? selected.student : "—";
      document.getElementById("dCourse").textContent = selected ? selected.course : "—";
      document.getElementById("dTopic").textContent = selected ? selected.topic : "—";
    }

    function showRequests() {
      const list = requests.filter(r =>
        filter === "all" || (filter === "urgent" && r.urgent) || (filter === "new" && r.isNew));

      requestList.innerHTML = list.map(r => `
        <div class="item clickable ${selected === r ? "selected" : ""}" data-student="${r.student}">
          <div class="circle"></div>
          <div class="text"><b>${r.student}</b><small>${r.course} - ${r.topic}</small></div>
          <span class="tag ${r.urgent ? "high" : "new"}">${r.urgent ? "Urgent" : "New"}</span>
        </div>`).join("");
      document.getElementById("noRequests").classList.toggle("hidden", list.length > 0);

      requestList.querySelectorAll(".item").forEach(function (row) {
        row.addEventListener("click", function () {
          selected = requests.find(r => r.student === row.dataset.student);
          showDetails();
          showRequests();
        });
      });
    }

    document.querySelectorAll("#filters .chip").forEach(function (chip) {
      chip.addEventListener("click", function () {
        document.querySelectorAll("#filters .chip").forEach(c => c.classList.remove("active"));
        chip.classList.add("active");
        filter = chip.dataset.filter;
        showRequests();
      });
    });

    // Accepting removes the request from the list
    document.getElementById("acceptBtn").addEventListener("click", function () {
      const msg = document.getElementById("msg");
      if (!selected) return showMessage(msg, "Select a request first", "error");
      requests = requests.filter(r => r !== selected);
      showMessage(msg, `Accepted ${selected.student}'s request`, "success");
      selected = null;
      showDetails();
      showRequests();
    });

    showRequests();
  }
}


/* =========================================================
   Part 6: Feature 6 - Exam Reminders - Salma Kafafy (19004919)
   ========================================================= */
if (onPages(["exam-reminders.html", "quiz-reminders.html", "assignment-deadlines.html"])) {
  /* Feature 6 - Exam Reminders - Salma Kafafy (19004919)
     Uses LIVE API 1: Nager.Date public holidays - https://date.nager.at */

  // ---------- Shared data for all three pages ----------
  const DEFAULT_REMINDERS = [
    { id: 1, type: "quiz", title: "Quiz 1", course: "Calculus", date: "2026-12-12", on: true },
    { id: 2, type: "quiz", title: "Quiz 2", course: "Algebra", date: "2026-12-20", on: false },
    { id: 3, type: "quiz", title: "Quiz 3", course: "Physics", date: "2027-01-07", on: true },
    { id: 4, type: "exam", title: "Midterm", course: "Physics", date: "2026-12-15", on: true },
    { id: 5, type: "exam", title: "Final", course: "Calculus", date: "2027-01-10", on: true }
  ];

  // Reminders are saved in the browser so changes stay after a refresh
  function loadReminders() {
    const saved = localStorage.getItem("reminders");
    return saved ? JSON.parse(saved) : DEFAULT_REMINDERS;
  }
  function saveReminders(list) {
    localStorage.setItem("reminders", JSON.stringify(list));
  }

  // "2026-12-12" -> "12 Dec 2026"
  function niceDate(iso) {
    return new Date(iso + "T00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  }

  // Today's date as "YYYY-MM-DD"
  function todayISO() {
    const d = new Date();
    return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  }

  // ---------- Page: Exam Reminders (overview) ----------
  const courseFilter = document.getElementById("courseFilter");
  if (courseFilter) {
    courseFilter.addEventListener("change", function () {
      const today = todayISO();
      const quizzes = loadReminders()
        .filter(r => r.type === "quiz" && r.date >= today)
        .filter(r => courseFilter.value === "all" || r.course === courseFilter.value)
        .sort((a, b) => a.date.localeCompare(b.date));

      document.getElementById("nextQuiz").textContent =
        quizzes.length ? niceDate(quizzes[0].date).slice(0, -5) : "None";
      // The three built-in deadlines (see the Assignment Deadlines page)
      const deadlineCourses = ["Calculus", "Physics", "Algebra"];
      const count = deadlineCourses.filter(c => courseFilter.value === "all" || c === courseFilter.value).length;
      document.getElementById("deadlines").textContent = count + (count === 1 ? " task" : " tasks");
    });
  }

  // ---------- Page: Quiz and Exam Reminders ----------
  const reminderList = document.getElementById("reminderList");
  if (reminderList) {
    let reminders = loadReminders();
    let currentType = "quiz";
    let editing = null;          // the reminder being edited
    let holidays = [];           // filled by the API below

    const msg = document.getElementById("msg");
    const newDate = document.getElementById("newDate");
    const holidayWarning = document.getElementById("holidayWarning");

    function showReminders() {
      const list = reminders
        .filter(r => r.type === currentType)
        .sort((a, b) => a.date.localeCompare(b.date));

      reminderList.innerHTML = list.map(r => `
        <div class="item clickable ${editing && editing.id === r.id ? "selected" : ""}" data-id="${r.id}">
          <div class="circle"></div>
          <div class="text"><b>${niceDate(r.date)} - ${r.title}</b><small>${r.course}</small></div>
          <button class="tag ${r.on ? "on" : ""}" data-toggle="${r.id}">${r.on ? "On" : "Off"}</button>
        </div>`).join("");

      // Tap the row: edit it
      reminderList.querySelectorAll(".item").forEach(function (row) {
        row.addEventListener("click", function () {
          editing = reminders.find(r => r.id === Number(row.dataset.id));
          document.getElementById("editTitle").textContent = `Editing: ${editing.title} - ${editing.course}`;
          newDate.value = editing.date;
          showReminders();
        });
      });

      // Tap On/Off: switch the reminder (stopPropagation so the row click does not run)
      reminderList.querySelectorAll("[data-toggle]").forEach(function (btn) {
        btn.addEventListener("click", function (e) {
          e.stopPropagation();
          const r = reminders.find(x => x.id === Number(btn.dataset.toggle));
          r.on = !r.on;
          saveReminders(reminders);
          showReminders();
        });
      });
    }

    // Quizzes / Exams tabs
    document.querySelectorAll("#tabs .chip").forEach(function (chip) {
      chip.addEventListener("click", function () {
        document.querySelectorAll("#tabs .chip").forEach(c => c.classList.remove("active"));
        chip.classList.add("active");
        currentType = chip.dataset.type;
        showReminders();
      });
    });

    document.getElementById("saveBtn").addEventListener("click", function () {
      holidayWarning.classList.add("hidden");
      if (!editing) return showMessage(msg, "Choose a reminder first", "error");
      if (newDate.value === "" || newDate.value < todayISO()) {
        return showMessage(msg, "Invalid date rejected", "error");
      }

      editing.date = newDate.value;
      editing.on = true;
      saveReminders(reminders);
      showReminders();
      showMessage(msg, `Date changed, Reminder updated (${document.getElementById("remindWhen").value})`, "success");

      // Uses the API data: warn if the new date is a public holiday
      if (holidays.length) showHolidays();
      const holiday = holidays.find(h => h.date === newDate.value);
      if (holiday) {
        holidayWarning.textContent = `Note: ${niceDate(holiday.date)} is a public holiday in Egypt (${holiday.name}).`;
        holidayWarning.className = "msg warn";
      }
    });

    // Shows the next 5 holidays and marks the ones that fall on a reminder date
    function showHolidays() {
      document.getElementById("holidayList").innerHTML = holidays.slice(0, 5).map(h => {
        const clash = reminders.some(r => r.date === h.date);
        return `
          <div class="item">
            <div class="circle">📅</div>
            <div class="text"><b>${h.name}</b><small>${niceDate(h.date)} · ${h.localName}</small></div>
            ${clash ? '<span class="tag high">Clashes with a reminder</span>' : ""}
          </div>`;
      }).join("");
    }

    // ----- LIVE API 1: get the next public holidays in Egypt -----
    async function loadHolidays() {
      const box = document.getElementById("holidayList");
      const year = new Date().getFullYear();
      try {
        // Ask for this year and next year at the same time, so December still shows January holidays
        const responses = await Promise.all([
          fetch(`https://date.nager.at/api/v3/PublicHolidays/${year}/EG`),
          fetch(`https://date.nager.at/api/v3/PublicHolidays/${year + 1}/EG`)
        ]);
        if (!responses[0].ok || !responses[1].ok) throw new Error("The holiday server did not answer");
        const thisYear = await responses[0].json();   // array of { date, name, localName, ... }
        const nextYear = await responses[1].json();

        // Keep only holidays from today onwards
        holidays = thisYear.concat(nextYear).filter(h => h.date >= todayISO());
        showHolidays();
      } catch (error) {
        box.innerHTML = '<p class="msg error">Could not load holidays. Check your internet connection.</p>';
        console.error(error);
      }
    }

    showReminders();
    loadHolidays();
  }

  // ---------- Page: Assignment Deadlines ----------
  const deadlineList = document.getElementById("deadlineList");
  if (deadlineList) {
    // Built-in deadlines are a number of days from today, so the countdown always works
    function daysFromToday(n) {
      const d = new Date();
      d.setDate(d.getDate() + n);
      return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    }
    const saved = JSON.parse(localStorage.getItem("extraDeadlines") || "[]");
    let deadlines = [
      { name: "Assignment 1", course: "Calculus", date: daysFromToday(1) },
      { name: "Assignment 2", course: "Physics", date: daysFromToday(3) },
      { name: "Quiz 3", course: "Algebra", date: daysFromToday(5) }
    ].concat(saved);

    const msg = document.getElementById("msg");

    function daysLeft(iso) {
      const ms = new Date(iso + "T00:00") - new Date(todayISO() + "T00:00");
      return Math.round(ms / 86400000);
    }

    function showDeadlines() {
      // Only future deadlines, soonest first
      const valid = deadlines.filter(d => daysLeft(d.date) >= 0)
                             .sort((a, b) => a.date.localeCompare(b.date));

      deadlineList.innerHTML = valid.map(d => {
        const left = daysLeft(d.date);
        const label = left === 0 ? "Today" : left === 1 ? "1 day" : left + " days";
        return `
          <div class="item">
            <div class="circle"></div>
            <div class="text"><b>${d.name}</b><small>${d.course || ""} · due ${niceDate(d.date)}</small></div>
            <span class="badge ${left <= 1 ? "red" : "grey"}">${label}</span>
          </div>`;
      }).join("");
      document.getElementById("noDeadlines").classList.toggle("hidden", valid.length > 0);
      return valid;
    }

    document.getElementById("addBtn").addEventListener("click", function () {
      const name = document.getElementById("taskName").value.trim();
      const date = document.getElementById("taskDate").value;
      if (name === "") return showMessage(msg, "Task name is required", "error");
      if (date === "" || date < todayISO()) return showMessage(msg, "Invalid date rejected", "error");

      const item = { name: name, course: "", date: date };
      deadlines.push(item);
      saved.push(item);
      localStorage.setItem("extraDeadlines", JSON.stringify(saved));
      document.getElementById("taskName").value = "";
      document.getElementById("taskDate").value = "";
      showDeadlines();
      showMessage(msg, "Deadline added", "success");
    });

    document.getElementById("remindBtn").addEventListener("click", function () {
      const valid = showDeadlines();
      if (valid.length === 0) return showMessage(msg, "No valid deadline. No reminder", "error");
      showMessage(msg, `Reminders set for ${valid.length} deadlines (1 day before each)`, "success");
    });

    showDeadlines();
  }
}


/* =========================================================
   Part 7: Feature 7 - Study Groups - Ahmed Hossam (19007149)
   ========================================================= */
if (onPages(["study-groups.html", "create-study-group.html", "join-study-groups.html"])) {
  /* Feature 7 - Study Groups - Ahmed Hossam (19007149) */

  // ---------- Shared data: saved in the browser (localStorage) ----------
  const DEFAULT_GROUPS = [
    { name: "Calculus crew", course: "Calculus", members: 4, max: 6, joined: false, owner: false },
    { name: "Physics lab prep", course: "Physics", members: 3, max: 6, joined: false, owner: false },
    { name: "Algebra night", course: "Algebra", members: 6, max: 6, joined: false, owner: false },
    { name: "Programming pairs", course: "Programming", members: 5, max: 6, joined: true, owner: false },
    { name: "Biology review", course: "Biology", members: 2, max: 6, joined: true, owner: false }
  ];

  function loadGroups() {
    const saved = localStorage.getItem("studyGroups");
    return saved ? JSON.parse(saved) : DEFAULT_GROUPS;
  }
  function saveGroups(groups) {
    localStorage.setItem("studyGroups", JSON.stringify(groups));
  }

  // ---------- Page: Study Groups (overview) ----------
  const groupCount = document.getElementById("groupCount");
  if (groupCount) {
    // Groups the student joined or owns
    groupCount.textContent = loadGroups().filter(g => g.joined || g.owner).length;
  }

  // ---------- Page: Create Study Group ----------
  const createBtn = document.getElementById("createBtn");
  if (createBtn) {
    const groupName = document.getElementById("groupName");
    const course = document.getElementById("course");
    const ownerNote = document.getElementById("ownerNote");
    const msg = document.getElementById("msg");

    function showMyGroups() {
      const mine = loadGroups().filter(g => g.owner);
      document.getElementById("myGroups").innerHTML = mine.length
        ? mine.map(g => `
            <div class="item">
              <div class="circle">👑</div>
              <div class="text"><b>${g.name}</b><small>${g.course} · ${g.members}/${g.max} members</small></div>
            </div>`).join("")
        : '<p class="hint">You have not created a group yet</p>';
    }

    // The "You will be the group owner" note appears once the user starts typing
    groupName.addEventListener("input", function () {
      ownerNote.classList.toggle("hidden", groupName.value.trim() === "");
    });

    createBtn.addEventListener("click", function () {
      const name = groupName.value.trim();
      if (name === "" || course.value === "") {
        return showMessage(msg, "Group name and course are required", "error");
      }
      const groups = loadGroups();
      if (groups.some(g => g.name.toLowerCase() === name.toLowerCase())) {
        return showMessage(msg, "A group with this name already exists", "error");
      }

      groups.push({ name: name, course: course.value, members: 1, max: 6, joined: true, owner: true,
                    details: document.getElementById("details").value.trim() });
      saveGroups(groups);

      groupName.value = "";
      course.value = "";
      document.getElementById("details").value = "";
      ownerNote.classList.add("hidden");
      showMessage(msg, `Group "${name}" created. Others can now find it on the Join page.`, "success");
      showMyGroups();
    });

    showMyGroups();
  }

  // ---------- Page: Join Study Groups ----------
  const groupList = document.getElementById("groupList");
  if (groupList) {
    const search = document.getElementById("search");
    const msg = document.getElementById("msg");
    let groups = loadGroups();

    function showGroups() {
      const text = search.value.trim().toLowerCase();
      const list = groups.filter(g =>
        g.name.toLowerCase().includes(text) || g.course.toLowerCase().includes(text));

      groupList.innerHTML = list.map(g => {
        let button;
        if (g.owner) button = '<span class="badge grey">Owner</span>';
        else if (g.joined) button = `<button class="badge grey" data-leave="${g.name}">Joined ✓</button>`;
        else if (g.members >= g.max) button = `<button class="badge red" data-full="${g.name}">Full</button>`;
        else button = `<button class="badge" data-join="${g.name}">Join</button>`;
        return `
          <div class="item">
            <div class="circle"></div>
            <div class="text"><b>${g.name}</b><small>${g.course} · ${g.members}/${g.max} members</small></div>
            ${button}
          </div>`;
      }).join("");
      document.getElementById("noGroups").classList.toggle("hidden", list.length > 0);

      groupList.querySelectorAll("[data-join]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          const g = groups.find(x => x.name === btn.dataset.join);
          g.joined = true;
          g.members++;
          saveGroups(groups);
          showMessage(msg, `You joined "${g.name}"`, "success");
          showGroups();
        });
      });
      groupList.querySelectorAll("[data-leave]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          const g = groups.find(x => x.name === btn.dataset.leave);
          g.joined = false;
          g.members--;
          saveGroups(groups);
          showMessage(msg, `You left "${g.name}"`, "warn");
          showGroups();
        });
      });
      groupList.querySelectorAll("[data-full]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          showMessage(msg, "This group is full", "error");
        });
      });
    }

    search.addEventListener("input", showGroups);
    showGroups();
  }
}


/* =========================================================
   Part 8: Feature 8 - Personalized Learning - Omar Elsheikh (19005472)
   ========================================================= */
if (onPages(["personalized-learning.html", "study-plan.html", "recommended-materials.html"])) {
  /* Feature 8 - Personalized Learning - Omar Elsheikh (19005472)
     Uses LIVE API 2: Open Library search - https://openlibrary.org/developers/api */

  const DEFAULT_GOAL = "Pass Calculus with A";
  function getGoal() {
    return localStorage.getItem("learningGoal") || DEFAULT_GOAL;
  }

  // ---------- Page: Personalized Learning (overview) ----------
  const goalText = document.getElementById("goalText");
  if (goalText) {
    goalText.textContent = getGoal();
  }

  // ---------- Page: My Study Plan ----------
  const updateBtn = document.getElementById("updateBtn");
  if (updateBtn) {
    const tasks = document.querySelectorAll(".task");
    const done = JSON.parse(localStorage.getItem("doneTasks") || "[]");   // indexes of finished tasks

    document.getElementById("goal").textContent = "Goal: " + getGoal();

    function updateProgress() {
      tasks.forEach((task, i) => task.classList.toggle("done", done.includes(i)));
      const percent = Math.round((done.length / tasks.length) * 100);
      document.getElementById("weekBar").style.width = percent + "%";
      document.getElementById("progressText").textContent =
        `${done.length} of ${tasks.length} tasks done · ` + (percent >= 50 ? "On track" : "Keep going");
    }

    // Tap a task to mark it done (tap again to undo)
    tasks.forEach(function (task, i) {
      task.addEventListener("click", function () {
        if (done.includes(i)) done.splice(done.indexOf(i), 1);
        else done.push(i);
        localStorage.setItem("doneTasks", JSON.stringify(done));
        updateProgress();
      });
    });

    updateBtn.addEventListener("click", function () {
      const input = document.getElementById("goalInput");
      const goal = input.value.trim();
      const msg = document.getElementById("msg");

      // A goal must have at least 5 characters and contain a letter
      if (goal.length < 5 || !/[a-zA-Z]/.test(goal)) {
        return showMessage(msg, "Goal cannot be empty or invalid", "error");
      }
      localStorage.setItem("learningGoal", goal);
      document.getElementById("goal").textContent = "Goal: " + goal;
      input.value = "";
      showMessage(msg, "Plan updated for your new goal", "success");
    });

    updateProgress();
  }

  // ---------- Page: Recommended Materials ----------
  const bookBtn = document.getElementById("bookBtn");
  if (bookBtn) {
    const bookSearch = document.getElementById("bookSearch");
    const bookList = document.getElementById("bookList");
    const bookMsg = document.getElementById("bookMsg");

    // ----- LIVE API 2: search Open Library for books on a topic -----
    async function findBooks(topic) {
      if (topic.trim() === "") {
        bookList.innerHTML = "";
        return showMessage(bookMsg, "Please type a topic first", "error");
      }

      bookMsg.classList.add("hidden");
      bookList.innerHTML = '<p class="hint">Searching Open Library...</p>';
      bookBtn.disabled = true;

      const url = "https://openlibrary.org/search.json?q=" + encodeURIComponent(topic) +
                  "&limit=6&fields=title,author_name,first_publish_year,key,cover_i";
      try {
        const response = await fetch(url);
        if (!response.ok) throw new Error("Server answered " + response.status);
        const data = await response.json();       // { numFound, docs: [ {title, author_name, ...} ] }

        if (data.docs.length === 0) {
          bookList.innerHTML = '<p class="hint">No books found for this topic</p>';
          return;
        }

        bookList.innerHTML = `<p class="owner">${data.numFound.toLocaleString()} books found. Showing the top ${data.docs.length}:</p>` +
          data.docs.map(book => {
            const cover = book.cover_i
              ? `<img src="https://covers.openlibrary.org/b/id/${book.cover_i}-S.jpg" alt="" width="36">`
              : '<div class="circle">📖</div>';
            const author = book.author_name ? book.author_name[0] : "Unknown author";
            const year = book.first_publish_year || "n/a";
            return `
              <a class="item" href="https://openlibrary.org${book.key}" target="_blank">
                ${cover}
                <div class="text"><b>${book.title}</b><small>${author} · ${year}</small></div>
                <span class="badge">Open</span>
              </a>`;
          }).join("");
      } catch (error) {
        bookList.innerHTML = "";
        showMessage(bookMsg, "Could not reach Open Library. Check your internet connection.", "error");
        console.error(error);
      } finally {
        bookBtn.disabled = false;
      }
    }

    bookBtn.addEventListener("click", () => findBooks(bookSearch.value));

    // Pressing Enter in the box also searches
    bookSearch.addEventListener("keydown", function (e) {
      if (e.key === "Enter") findBooks(bookSearch.value);
    });

    // Quick topic chips fill the box and search
    document.querySelectorAll("#quickTopics .chip").forEach(function (chip) {
      chip.addEventListener("click", function () {
        document.querySelectorAll("#quickTopics .chip").forEach(c => c.classList.remove("active"));
        chip.classList.add("active");
        bookSearch.value = chip.dataset.topic;
        findBooks(chip.dataset.topic);
      });
    });
  }
}
