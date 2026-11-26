const STORAGE_KEY = "talentpath_demo_v1";

const defaultData = {
  profile: {
    name: "Belinda A.",
    title: "Digital & Business Professional",
    location: "Nairobi, Kenya",
    email: "belinda.demo@example.com",
    phone: "",
    summary: "A motivated professional with experience in business operations, project coordination and digital tools. Interested in opportunities that make use of transferable skills."
  },

  education: [
    {
      id: 1,
      qualification: "Diploma in Business Information Technology",
      institution: "Example Technical Institute",
      country: "Country of study",
      year: "2021",
      status: "Self-reported"
    }
  ],

  skills: [
    {
      id: 2,
      name: "Project coordination",
      level: "Advanced",
      years: "3",
      description: "Planning tasks, coordinating teams and tracking deliverables."
    },
    {
      id: 3,
      name: "Data analysis",
      level: "Intermediate",
      years: "2",
      description: "Working with spreadsheets and preparing simple reports."
    },
    {
      id: 4,
      name: "Communication",
      level: "Advanced",
      years: "4",
      description: "Written and verbal communication with different stakeholders."
    }
  ],

  evidence: [
    {
      id: 5,
      title: "Project portfolio",
      type: "Portfolio link",
      url: "https://example.com/portfolio",
      notes: "Sample link only — replace with your own evidence.",
      status: "Submitted"
    },
    {
      id: 6,
      title: "Course certificate",
      type: "Certificate",
      url: "",
      notes: "Example record. No document is uploaded in this demo.",
      status: "Self-reported"
    }
  ],

  pathway: [
    {
      id: 1,
      title: "List your qualifications",
      description: "Record the qualification name, institution, country and year of completion.",
      done: true
    },
    {
      id: 2,
      title: "Gather available documents",
      description: "Collect certificates, transcripts, course descriptions or other supporting records.",
      done: false
    },
    {
      id: 3,
      title: "Identify the relevant recognition body",
      description: "Check which Kenyan authority or professional regulator is responsible for your qualification or profession.",
      done: false
    },
    {
      id: 4,
      title: "Confirm the current application requirements",
      description: "Use the relevant authority's official guidance to confirm documents, fees, timelines and procedures.",
      done: false
    },
    {
      id: 5,
      title: "Explore assessment or bridging options",
      description: "Ask the relevant institution or regulator whether additional assessment, training or supervised practice is needed.",
      done: false
    }
  ],

  projects: []
};

let data = loadData();
let currentPage = "overview";
let toastTimer;


/* =====================================
   DATA MANAGEMENT
===================================== */

function loadData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    return saved
      ? { ...structuredClone(defaultData), ...JSON.parse(saved) }
      : structuredClone(defaultData);

  } catch {
    return structuredClone(defaultData);
  }
}

function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  updateIdentity();
}

function esc(value = "") {
  return String(value).replace(/[&<>"']/g, c => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[c]));
}

function initials(name) {
  return (name || "TP")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map(x => x[0]?.toUpperCase() || "")
    .join("") || "TP";
}

function updateIdentity() {
  const name = data.profile.name || "Your name";

  ["sidebarName"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = name;
  });

  ["sidebarInitials", "topInitials"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = initials(name);
  });
}

function notify(message) {
  const el = document.getElementById("toast");

  el.textContent = message;
  el.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    el.classList.remove("show");
  }, 2600);
}


/* =====================================
   PAGE NAVIGATION
===================================== */

/* Show the public landing page and its navbar. */

function showPublic() {
  document.getElementById("publicSite").classList.remove("hidden");
  document.getElementById("appShell").classList.add("hidden");

  const mainNav = document.getElementById("mainNav");

  mainNav.style.display = "";
  mainNav.classList.remove("open");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}


/* Show the dashboard and hide the landing-page navbar. */

function showApp(page = "overview") {
  document.getElementById("publicSite").classList.add("hidden");
  document.getElementById("appShell").classList.remove("hidden");

  document.getElementById("mainNav").style.display = "none";

  document.getElementById("sidebar").classList.remove("open");

  renderPage(page);

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}


function setPageHeading(title, subtitle) {
  document.getElementById("pageTitle").textContent = title;

  document.getElementById("pageBreadcrumb").textContent =
    title.replace(/^Welcome back, /, "");

  document.getElementById("pageSubtitle").textContent = subtitle;
}


function progress() {
  const items = data.pathway || [];

  return items.length
    ? Math.round(items.filter(x => x.done).length / items.length * 100)
    : 0;
}


function tag(status) {
  const cls =
    status === "Reviewed"
      ? "reviewed"
      : status === "Self-reported" || status === "Submitted"
        ? "pending"
        : "";

  return `<span class="tag ${cls}">${esc(status)}</span>`;
}


function emptyState(message) {
  return `<div class="empty-state"><span>＋</span>${esc(message)}</div>`;
}


/* =====================================
   DASHBOARD PAGE RENDERING
===================================== */

function renderPage(page) {
  currentPage = page;

  document.querySelectorAll(".side-link[data-page]").forEach(b => {
    b.classList.toggle("active", b.dataset.page === page);
  });

  const content = document.getElementById("pageContent");

  const pages = {
    overview: renderOverview,
    profile: renderProfile,
    education: renderEducation,
    skills: renderSkills,
    evidence: renderEvidence,
    pathway: renderPathway,
    passport: renderPassport
  };

  (pages[page] || renderOverview)(content);

  const labels = {
    overview: [
      "Welcome back, " + (data.profile.name.split(" ")[0] || "there"),
      "Keep your professional story organised and move forward one step at a time."
    ],

    profile: [
      "My profile",
      "Tell your professional story and keep your contact details up to date."
    ],

    education: [
      "Education & credentials",
      "Record your learning history and qualifications."
    ],

    skills: [
      "Skills & experience",
      "Describe what you can do and the experience behind it."
    ],

    evidence: [
      "Evidence library",
      "Keep a simple record of documents, links and other supporting evidence."
    ],

    pathway: [
      "Recognition pathway",
      "Track useful preparation steps for your qualification-recognition journey."
    ],

    passport: [
      "Your Skills Passport",
      "A shareable summary of the information you have added to this demo."
    ]
  };

  setPageHeading(...labels[page]);

  updateIdentity();
}


/* =====================================
   OVERVIEW PAGE
===================================== */

function renderOverview(el) {
  const p = progress();
  const profile = data.profile;

  el.innerHTML = `
    <div class="dashboard-grid">

      <div>

        <div class="panel">

          <div class="panel-head">
            <h3>Your candidate profile</h3>
            <button class="action-link" data-page="profile">
              Edit profile →
            </button>
          </div>

          <div class="profile-summary">

            <div class="person-avatar">
              ${esc(initials(profile.name))}
            </div>

            <div>
              <h3>${esc(profile.name || "Your name")}</h3>
              <p>${esc(profile.title || "Add your professional title")}</p>
              <small>⌖ ${esc(profile.location || "Add your location")}</small>
            </div>

          </div>

          <div class="stat-grid">

            <div class="stat-card">
              <strong>${data.education.length}</strong>
              <span>Qualifications</span>
            </div>

            <div class="stat-card">
              <strong>${data.skills.length}</strong>
              <span>Skills listed</span>
            </div>

            <div class="stat-card">
              <strong>${data.evidence.length}</strong>
              <span>Evidence records</span>
            </div>

          </div>

        </div>


        <div class="panel">

          <div class="panel-head">
            <h3>Recognition pathway</h3>

            <button class="action-link" data-page="pathway">
              View checklist →
            </button>
          </div>

          <div class="progress-row">

            <div class="progress-ring" style="--progress:${p * 3.6}deg">
              <strong>${p}%</strong>
            </div>

            <p>
              <b>
                ${data.pathway.filter(x => x.done).length}
                of ${data.pathway.length} steps completed
              </b>
              <br>
              These are preparation steps only. Completing them does not mean a qualification has been officially recognised.
            </p>

          </div>

        </div>


        <div class="panel">

          <div class="panel-head">
            <h3>Recent qualifications</h3>

            <button class="action-link" data-page="education">
              Manage →
            </button>
          </div>

          ${
            data.education.length
              ? `<div class="record-list">
                  ${data.education.slice(0, 3).map(x => `
                    <div class="record-row">

                      <div class="record-icon">▤</div>

                      <div>
                        <b>${esc(x.qualification)}</b>
                        <small>
                          ${esc(x.institution)} · ${esc(x.year)}
                        </small>
                      </div>

                      <div class="row-end">
                        ${tag(x.status)}
                      </div>

                    </div>
                  `).join("")}
                </div>`
              : emptyState("Add your first qualification.")
          }

        </div>

      </div>


      <div>

        <div class="panel">

          <div class="panel-head">
            <h3>Quick actions</h3>
          </div>

          <div class="quick-actions">

            <button class="quick-action" data-action="add-education">
              <span>＋</span>
              Add qualification
            </button>

            <button class="quick-action" data-action="add-skill">
              <span>✳</span>
              Add a skill
            </button>

            <button class="quick-action" data-action="add-evidence">
              <span>⌁</span>
              Add evidence
            </button>

            <button class="quick-action" data-page="passport">
              <span>▧</span>
              View passport
            </button>

          </div>

        </div>


        <div class="panel">

          <div class="panel-head">
            <h3>Suggested next steps</h3>
          </div>

          <div class="task-list">

            ${data.pathway.slice(0, 3).map(x => `
              <div class="task ${x.done ? "done" : ""}">

                <span class="task-check">
                  ${x.done ? "✓" : ""}
                </span>

                <div>
                  ${esc(x.title)}

                  <small>
                    ${x.done
                      ? "Marked complete"
                      : "You can update this in your pathway"}
                  </small>
                </div>

              </div>
            `).join("")}

          </div>

        </div>


        <div class="notice">
          <b>Important:</b>
          TalentPath is not a credential evaluation service.
          Always confirm recognition requirements directly with
          the relevant Kenyan authority or professional regulator.
        </div>

      </div>

    </div>
  `;
}


/* =====================================
   PROFILE PAGE
===================================== */

function renderProfile(el) {
  const p = data.profile;

  el.innerHTML = `
    <div class="panel">

      <div class="panel-head">
        <h3>Personal and professional details</h3>
      </div>

      <form id="profileForm">

        <div class="form-grid">

          ${field("Full name", "name", p.name, "text", false)}

          ${field("Professional title", "title", p.title)}

          ${field("Location", "location", p.location)}

          ${field("Email address", "email", p.email, "email")}

          ${field("Phone (optional)", "phone", p.phone)}

          <div class="field full">

            <label for="summary">
              Professional summary
            </label>

            <textarea
              id="summary"
              name="summary"
              placeholder="Briefly describe your experience, strengths and career goals"
            >${esc(p.summary)}</textarea>

          </div>

        </div>

        <p class="form-note">
          Only enter information you are comfortable using in this demonstration.
          Do not enter asylum case details, passport numbers or other sensitive identity information.
        </p>

        <button class="btn btn-primary" type="submit">
          Save profile
        </button>

      </form>

    </div>
  `;

  document.getElementById("profileForm").addEventListener("submit", e => {
    e.preventDefault();

    const fd = new FormData(e.currentTarget);

    for (const [k, v] of fd.entries()) {
      data.profile[k] = v.trim();
    }

    saveData();

    renderPage("profile");

    notify("Profile saved on this device.");
  });
}


function field(label, name, value = "", type = "text", required = true, placeholder = "") {
  return `
    <div class="field">

      <label for="${name}">
        ${label}${required ? " *" : ""}
      </label>

      <input
        id="${name}"
        name="${name}"
        type="${type}"
        value="${esc(value)}"
        placeholder="${esc(placeholder)}"
        ${required ? "required" : ""}
      >

    </div>
  `;
}


/* =====================================
   EDUCATION PAGE
===================================== */

function renderEducation(el) {
  el.innerHTML = `
    <div class="section-toolbar">

      <p>
        List qualifications and learning experiences you want to include.
      </p>

      <button class="btn btn-primary btn-small" data-action="add-education">
        ＋ Add qualification
      </button>

    </div>


    <div class="panel">

      <div class="table-scroll">

        <table class="data-table">

          <thead>
            <tr>
              <th>QUALIFICATION</th>
              <th>INSTITUTION</th>
              <th>COUNTRY</th>
              <th>YEAR</th>
              <th>RECORD STATUS</th>
              <th></th>
            </tr>
          </thead>

          <tbody>

            ${
              data.education.length
                ? data.education.map(x => `
                    <tr>

                      <td>
                        <b>${esc(x.qualification)}</b>
                      </td>

                      <td>${esc(x.institution)}</td>

                      <td>${esc(x.country)}</td>

                      <td>${esc(x.year)}</td>

                      <td>${tag(x.status)}</td>

                      <td>
                        <button
                          class="action-link"
                          data-delete="education"
                          data-id="${x.id}"
                        >
                          Remove
                        </button>
                      </td>

                    </tr>
                  `).join("")
                : `
                    <tr>
                      <td colspan="6">
                        ${emptyState("No qualifications added yet.")}
                      </td>
                    </tr>
                  `
            }

          </tbody>

        </table>

      </div>

    </div>


    <p class="form-note">
      A record marked “Self-reported” is information entered by the candidate.
      It is not an official assessment or verification.
    </p>
  `;
}


/* =====================================
   SKILLS PAGE
===================================== */

function renderSkills(el) {
  el.innerHTML = `
    <div class="section-toolbar">

      <p>
        Add technical, professional and transferable skills.
      </p>

      <button class="btn btn-primary btn-small" data-action="add-skill">
        ＋ Add skill
      </button>

    </div>


    <div class="panel">

      <div class="record-list">

        ${
          data.skills.length
            ? data.skills.map(x => `
                <div class="record-row">

                  <div class="record-icon">✳</div>

                  <div>

                    <b>${esc(x.name)}</b>

                    <small>
                      ${esc(x.level)} ·
                      ${esc(x.years || "—")} years experience ·
                      ${esc(x.description || "")}
                    </small>

                  </div>

                  <div class="row-end">

                    <button
                      class="action-link"
                      data-delete="skills"
                      data-id="${x.id}"
                    >
                      Remove
                    </button>

                  </div>

                </div>
              `).join("")
            : emptyState("Add skills you would like to demonstrate.")
        }

      </div>

    </div>
  `;
}


/* =====================================
   EVIDENCE PAGE
===================================== */

function renderEvidence(el) {
  el.innerHTML = `
    <div class="notice">

      <b>Evidence privacy:</b>
      This prototype stores only the details and links you enter in this browser.
      It does not upload files to a secure server.
      Do not add confidential documents or sensitive personal information.

    </div>


    <div class="section-toolbar">

      <p>
        Record certificates, work samples, references or portfolio links.
      </p>

      <button class="btn btn-primary btn-small" data-action="add-evidence">
        ＋ Add evidence
      </button>

    </div>


    <div class="panel">

      <div class="record-list">

        ${
          data.evidence.length
            ? data.evidence.map(x => `
                <div class="record-row">

                  <div class="record-icon">⌁</div>

                  <div>

                    <b>${esc(x.title)}</b>

                    <small>
                      ${esc(x.type)}
                      ${x.url ? " · " + esc(x.url) : ""}
                      <br>
                      ${esc(x.notes || "")}
                    </small>

                  </div>

                  <div class="row-end">

                    ${tag(x.status)}

                    <br>

                    <button
                      class="action-link"
                      data-delete="evidence"
                      data-id="${x.id}"
                    >
                      Remove
                    </button>

                  </div>

                </div>
              `).join("")
            : emptyState("No evidence records yet.")
        }

      </div>

    </div>
  `;
}


/* =====================================
   RECOGNITION PATHWAY PAGE
===================================== */

function renderPathway(el) {
  const p = progress();

  el.innerHTML = `
    <div class="panel">

      <div class="panel-head">

        <div>

          <h3>Your preparation checklist</h3>

          <p class="small-muted">
            Tick a step when you have completed it.
          </p>

        </div>

        <div class="tag">
          ${p}% complete
        </div>

      </div>


      <div class="pathway-list">

        ${data.pathway.map(x => `
          <label class="pathway-item ${x.done ? "complete" : ""}">

            <input
              type="checkbox"
              data-pathway="${x.id}"
              ${x.done ? "checked" : ""}
            >

            <span>

              <b>${esc(x.title)}</b>

              <p>${esc(x.description)}</p>

            </span>

          </label>
        `).join("")}

      </div>

    </div>


    <div class="notice">

      <b>Kenya-specific reminder:</b>
      The correct route depends on the qualification and profession.
      For foreign academic qualifications, check the Commission for
      University Education (CUE) guidance where applicable.
      Regulated professions may have their own councils or boards.
      Confirm the latest requirements with the relevant official body;
      this checklist is general guidance, not a determination of eligibility.

    </div>
  `;
}


/* =====================================
   SKILLS PASSPORT PAGE
===================================== */

function renderPassport(el) {
  const p = data.profile;

  el.innerHTML = `
    <div class="notice">

      <b>Demo Skills Passport:</b>
      This is a candidate-created summary, not an official credential,
      certificate, professional licence or verified assessment.
      Items are shown as self-reported unless an authorised reviewer
      verifies them outside this prototype.

    </div>


    <div class="passport-sheet" id="passportPrint">

      <div class="passport-sheet-top">

        <div>

          <div class="eyebrow">
            TALENTPATH · SKILLS PASSPORT
          </div>

          <h2>${esc(p.name || "Candidate name")}</h2>

          <p>
            ${esc(p.title || "Professional profile")} ·
            ${esc(p.location || "")}
          </p>

        </div>

        <span class="status-pill status-demo">
          CANDIDATE SUMMARY
        </span>

      </div>


      <div class="passport-sheet-body">

        <div class="passport-block">

          <h4>PROFESSIONAL SUMMARY</h4>

          <p>${esc(p.summary || "No summary added yet.")}</p>

        </div>


        <div class="passport-block">

          <h4>CONTACT</h4>

          <p>
            ${esc(p.email || "")}
            ${p.phone ? " · " + esc(p.phone) : ""}
          </p>

        </div>


        <div class="passport-block">

          <h4>
            EDUCATION & QUALIFICATIONS (${data.education.length})
          </h4>

          ${
            data.education.length
              ? data.education.map(x => `
                  <p>
                    <b>${esc(x.qualification)}</b> —
                    ${esc(x.institution)},
                    ${esc(x.country)}
                    (${esc(x.year)}) ·
                    ${esc(x.status)}
                  </p>
                `).join("<br>")
              : "<p>No qualifications recorded.</p>"
          }

        </div>


        <div class="passport-block">

          <h4>SKILLS (${data.skills.length})</h4>

          <div class="passport-tags">

            ${
              data.skills.length
                ? data.skills.map(x => `
                    <span>
                      ${esc(x.name)} · ${esc(x.level)}
                    </span>
                  `).join("")
                : "<p>No skills recorded.</p>"
            }

          </div>

        </div>


        <div class="passport-block">

          <h4>EVIDENCE RECORDS (${data.evidence.length})</h4>

          ${
            data.evidence.length
              ? data.evidence.map(x => `
                  <p>
                    <b>${esc(x.title)}</b> —
                    ${esc(x.type)} ·
                    ${esc(x.status)}
                  </p>
                `).join("")
              : "<p>No evidence recorded.</p>"
          }

        </div>


        <div class="passport-block">

          <h4>RECOGNITION PREPARATION</h4>

          <p>
            ${data.pathway.filter(x => x.done).length}
            of ${data.pathway.length}
            general preparation steps marked complete
            (${progress()}%).
            This does not indicate official recognition.
          </p>

        </div>

      </div>

    </div>


    <div class="hero-actions" style="margin-top:17px;justify-content:center">

      <button class="btn btn-primary" id="printPassport">
        Print / Save as PDF
      </button>

      <button class="btn btn-outline" id="exportPassport">
        Export data (JSON)
      </button>

    </div>
  `;

  document.getElementById("printPassport").addEventListener("click", () => {
    window.print();
  });

  document.getElementById("exportPassport").addEventListener("click", exportData);
}


/* =====================================
   ADD RECORD MODAL
===================================== */

function openModal(kind) {
  const configs = {

    education: {
      title: "Add a qualification",

      fields: [
        ["qualification", "Qualification name", "text"],
        ["institution", "Institution", "text"],
        ["country", "Country of study", "text"],
        ["year", "Year completed", "text"],
        ["status", "Record status", "select", ["Self-reported", "Submitted"]]
      ]
    },

    skills: {
      title: "Add a skill",

      fields: [
        ["name", "Skill name", "text"],
        ["level", "Proficiency level", "select", ["Beginner", "Intermediate", "Advanced", "Expert"]],
        ["years", "Years of experience", "number"],
        ["description", "How have you used this skill?", "textarea"]
      ]
    },

    evidence: {
      title: "Add an evidence record",

      fields: [
        ["title", "Evidence title", "text"],
        ["type", "Evidence type", "select", ["Certificate", "Portfolio link", "Work sample", "Reference", "Transcript", "Other"]],
        ["url", "Link (optional)", "url"],
        ["notes", "Notes", "textarea"],
        ["status", "Record status", "select", ["Self-reported", "Submitted"]]
      ]
    }

  };

  const cfg = configs[kind];

  if (!cfg) return;

  document.getElementById("modalTitle").textContent = cfg.title;

  document.getElementById("modalBody").innerHTML = `
    <form id="recordForm">

      <div class="form-grid">

        ${cfg.fields.map(([name, label, type, options]) => {

          if (type === "select") {
            return `
              <div class="field">

                <label for="m_${name}">
                  ${label} *
                </label>

                <select
                  id="m_${name}"
                  name="${name}"
                  required
                >
                  ${options.map(o => `<option>${o}</option>`).join("")}
                </select>

              </div>
            `;
          }

          if (type === "textarea") {
            return `
              <div class="field full">

                <label for="m_${name}">
                  ${label}
                </label>

                <textarea
                  id="m_${name}"
                  name="${name}"
                ></textarea>

              </div>
            `;
          }

          return `
            <div class="field ${name === "notes" ? "full" : ""}">

              <label for="m_${name}">
                ${label}
                ${["url", "years", "description"].includes(name) ? "" : " *"}
              </label>

              <input
                id="m_${name}"
                name="${name}"
                type="${type}"
                ${["url", "years", "description"].includes(name) ? "" : "required"}
              >

            </div>
          `;

        }).join("")}

      </div>


      <div class="modal-actions">

        <button
          type="button"
          class="btn btn-outline"
          id="cancelModal"
        >
          Cancel
        </button>

        <button
          class="btn btn-primary"
          type="submit"
        >
          Save record
        </button>

      </div>

    </form>
  `;

  document.getElementById("modalBackdrop").classList.remove("hidden");

  document.getElementById("cancelModal").onclick = closeModal;

  document.getElementById("recordForm").onsubmit = e => {
    e.preventDefault();

    const obj = Object.fromEntries(
      new FormData(e.currentTarget).entries()
    );

    obj.id = Date.now();

    if (kind === "education" && !obj.status) {
      obj.status = "Self-reported";
    }

    if (kind === "evidence" && !obj.status) {
      obj.status = "Self-reported";
    }

    data[kind].push(obj);

    saveData();

    closeModal();

    renderPage(currentPage);

    notify("Record added successfully.");
  };
}


function closeModal() {
  document.getElementById("modalBackdrop").classList.add("hidden");
}


/* =====================================
   EXPORT DATA
===================================== */

function exportData() {
  const blob = new Blob(
    [
      JSON.stringify(
        {
          product: "TalentPath demo Skills Passport",
          exportedAt: new Date().toISOString(),
          notice: "Candidate-entered demonstration data; not official verification.",
          ...data
        },
        null,
        2
      )
    ],
    {
      type: "application/json"
    }
  );

  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");

  a.href = url;
  a.download = "talentpath-skills-passport.json";

  a.click();

  URL.revokeObjectURL(url);

  notify("Your data export has been prepared.");
}


/* =====================================
   MAIN CLICK EVENT LISTENER
===================================== */

document.addEventListener("click", e => {

  /* Dashboard and home navigation */

  const view = e.target.closest("[data-view]");

  if (view) {
    e.preventDefault();

    if (view.dataset.view === "home") {
      showPublic();
    } else {
      showApp("overview");
    }

    return;
  }


  /* Dashboard page navigation */

  const page = e.target.closest("[data-page]");

  if (page) {
    renderPage(page.dataset.page);

    document.getElementById("sidebar").classList.remove("open");

    return;
  }


  /* Add record actions */

  const action = e.target.closest("[data-action]");

  if (action) {
    openModal(action.dataset.action.replace("add-", ""));
    return;
  }


  /* Delete records */

  const del = e.target.closest("[data-delete]");

  if (del) {
    const key = del.dataset.delete;
    const id = Number(del.dataset.id);

    if (confirm("Remove this record?")) {

      data[key] = data[key].filter(x => x.id !== id);

      saveData();

      renderPage(currentPage);

      notify("Record removed.");
    }

    return;
  }


  /* Journey stage navigation */

  const stage = e.target.closest("[data-stage]");

  if (stage) {
    renderJourney(Number(stage.dataset.stage));
    return;
  }


  /* =====================================
     FIXED LANDING PAGE SECTION NAVIGATION
  ===================================== */

  const scroll = e.target.closest("[data-scroll]");

  if (scroll) {

    e.preventDefault();

    /* Make sure the public landing page is visible. */

    document.getElementById("publicSite").classList.remove("hidden");

    /* Hide the dashboard. */

    document.getElementById("appShell").classList.add("hidden");

    /* Make the landing-page navbar visible again. */

    const mainNav = document.getElementById("mainNav");

    mainNav.style.display = "";

    /* Find the requested landing-page section. */

    const targetId = scroll.dataset.scroll;

    const targetSection = document.getElementById(targetId);

    if (targetSection) {

  // Highlight the selected navbar link.
  document.querySelectorAll(".main-nav a[data-scroll]").forEach(link => {
    link.classList.remove("active");
  });

  scroll.classList.add("active");

  // Scroll to the selected section.
  targetSection.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });



    } else {

      console.error("Section not found:", targetId);

    }

    /* Close the mobile navigation menu. */

    mainNav.classList.remove("open");
  }

});


/* =====================================
   PATHWAY CHECKBOXES
===================================== */

document.addEventListener("change", e => {

  if (e.target.matches("[data-pathway]")) {

    const item = data.pathway.find(
      x => x.id === Number(e.target.dataset.pathway)
    );

    if (item) {

      item.done = e.target.checked;

      saveData();

      renderPage("pathway");

      notify("Pathway progress updated.");
    }
  }

});


/* =====================================
   MENU AND MODAL BUTTONS
===================================== */

document.getElementById("mobileMenu").addEventListener("click", () => {

  document.getElementById("mainNav").classList.toggle("open");

});


document.getElementById("appMenu").addEventListener("click", () => {

  document.getElementById("sidebar").classList.toggle("open");

});


document.getElementById("closeModal").addEventListener("click", closeModal);


document.getElementById("modalBackdrop").addEventListener("click", e => {

  if (e.target.id === "modalBackdrop") {
    closeModal();
  }

});


document.getElementById("exportTop").addEventListener("click", exportData);


/* =====================================
   JOURNEY SECTION
===================================== */

function renderJourney(index) {

  const stages = [

    [
      "Start with your story.",
      "Build a profile that captures your education, work history, strengths and career direction. You decide what to include.",
      "PERSON-CENTRED INTAKE",
      "◎"
    ],

    [
      "Bring your evidence together.",
      "Record certificates, transcripts, references, work samples and portfolio links. Keep track of what you have and what you may still need.",
      "ORGANISE SUPPORTING INFORMATION",
      "⌁"
    ],

    [
      "Explore how skills can be demonstrated.",
      "Depending on the role or profession, an employer, training provider or authorised body may use interviews, practical tasks or other assessments.",
      "SKILLS DEMONSTRATION",
      "✳"
    ],

    [
      "Understand possible next steps.",
      "Identify gaps and ask the relevant institution or regulator about bridging courses, additional learning or supervised practice where applicable.",
      "PLAN YOUR NEXT STEP",
      "↗"
    ],

    [
      "Present a clear skills summary.",
      "Bring your self-reported qualifications, skills and evidence records together in a candidate-created Skills Passport you can review and export.",
      "CANDIDATE SKILLS PASSPORT",
      "▧"
    ]

  ];

  const s = stages[index];

  document.querySelectorAll(".journey-tab").forEach(b => {

    b.classList.toggle(
      "active",
      Number(b.dataset.stage) === index
    );

  });

  document.getElementById("journeyDetail").innerHTML = `

    <div class="journey-number">
      0${index + 1} / 05
    </div>

    <div class="journey-illustration">
      ${s[3]}
    </div>

    <h3>${s[0]}</h3>

    <p>${s[1]}</p>

    <div class="detail-foot">

      <span>${s[2]}</span>

      <span>→</span>

    </div>

  `;
}


/* =====================================
   INITIALISE TALENTPATH
===================================== */

renderJourney(0);

updateIdentity();


