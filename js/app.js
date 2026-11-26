
/* =========================================================
   TALENTPATH — MAIN JAVASCRIPT
   HTML + CSS + Vanilla JavaScript frontend demonstration
   Data is saved in this browser using localStorage.
========================================================= */

const STORAGE_KEY = "talentpath_demo_v1";

/* =========================================================
   1. DEFAULT DEMONSTRATION DATA
========================================================= */

const defaultData = {
  profile: {
    name: "Belinda A.",
    title: "Digital & Business Professional",
    location: "Nairobi, Kenya",
    email: "belinda.demo@example.com",
    phone: "",
    summary:
      "A motivated professional with experience in business operations, project coordination and digital tools. Interested in opportunities that make use of transferable skills."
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

  projects: [],
  assessments: [],
  bridgingRequests: [],
  opportunities: [],

  readiness: {
    registration: false,
    kra: false,
    payment: false,
    permit: false,
    contract: false
  }
};

/* =========================================================
   2. LOAD AND SAVE DATA
========================================================= */

function loadData() {
  const defaults = structuredClone(defaultData);

  try {
    const savedText = localStorage.getItem(STORAGE_KEY);

    if (!savedText) return defaults;

    const saved = JSON.parse(savedText);

    if (!saved || typeof saved !== "object" || Array.isArray(saved)) {
      return defaults;
    }

    return {
      ...defaults,
      ...saved,

      profile: {
        ...defaults.profile,
        ...(saved.profile && typeof saved.profile === "object"
          ? saved.profile
          : {})
      },

      education: Array.isArray(saved.education) ? saved.education : defaults.education,
      skills: Array.isArray(saved.skills) ? saved.skills : defaults.skills,
      evidence: Array.isArray(saved.evidence) ? saved.evidence : defaults.evidence,
      pathway: Array.isArray(saved.pathway) ? saved.pathway : defaults.pathway,
      projects: Array.isArray(saved.projects) ? saved.projects : defaults.projects,
      assessments: Array.isArray(saved.assessments) ? saved.assessments : [],
      bridgingRequests: Array.isArray(saved.bridgingRequests) ? saved.bridgingRequests : [],
      opportunities: Array.isArray(saved.opportunities) ? saved.opportunities : [],

      readiness: {
        ...defaults.readiness,
        ...(saved.readiness && typeof saved.readiness === "object"
          ? saved.readiness
          : {})
      }
    };
  } catch (error) {
    console.error("Could not load TalentPath data:", error);
    return defaults;
  }
}

let data = loadData();
let currentPage = "overview";
let toastTimer;

function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  updateIdentity();
}

/* =========================================================
   3. GENERAL HELPER FUNCTIONS
========================================================= */

function esc(value = "") {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function initials(name) {
  return (name || "TP")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map(part => part[0]?.toUpperCase() || "")
    .join("") || "TP";
}

function updateIdentity() {
  const name = data.profile.name || "Your name";

  const sidebarName = document.getElementById("sidebarName");
  if (sidebarName) sidebarName.textContent = name;

  ["sidebarInitials", "topInitials"].forEach(id => {
    const element = document.getElementById(id);
    if (element) element.textContent = initials(name);
  });
}

function notify(message) {
  const element = document.getElementById("toast");
  if (!element) return;

  element.textContent = message;
  element.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    element.classList.remove("show");
  }, 2600);
}

function emptyState(message) {
  return `<div class="empty-state"><span>＋</span>${esc(message)}</div>`;
}

function tag(status) {
  const className =
    status === "Approved" || status === "Reviewed"
      ? "reviewed"
      : status === "Self-reported" || status === "Submitted" ||
        status === "Pending"
        ? "pending"
        : "";

  return `<span class="tag ${className}">${esc(status)}</span>`;
}

function progress() {
  const items = data.pathway || [];

  return items.length
    ? Math.round(items.filter(item => item.done).length / items.length * 100)
    : 0;
}

function readinessPercentage() {
  const keys = Object.keys(data.readiness);
  const completed = keys.filter(key => data.readiness[key]).length;

  return keys.length ? Math.round(completed / keys.length * 100) : 0;
}

function formatDate(date) {
  return new Date(date).toLocaleDateString();
}

/* =========================================================
   4. PUBLIC WEBSITE AND DASHBOARD NAVIGATION
========================================================= */

function showPublic() {
  document.getElementById("publicSite")?.classList.remove("hidden");
  document.getElementById("appShell")?.classList.add("hidden");

  const nav = document.getElementById("mainNav");

  if (nav) {
    nav.style.display = "";
    nav.classList.remove("open");
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showApp(page = "overview") {
  document.getElementById("publicSite")?.classList.add("hidden");
  document.getElementById("appShell")?.classList.remove("hidden");

  const nav = document.getElementById("mainNav");
  if (nav) nav.style.display = "none";

  document.getElementById("sidebar")?.classList.remove("open");

  renderPage(page);

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function setPageHeading(title, subtitle) {
  const pageTitle = document.getElementById("pageTitle");
  const breadcrumb = document.getElementById("pageBreadcrumb");
  const pageSubtitle = document.getElementById("pageSubtitle");

  if (pageTitle) pageTitle.textContent = title;

  if (breadcrumb) {
    breadcrumb.textContent = title.replace(/^Welcome back, /, "");
  }

  if (pageSubtitle) pageSubtitle.textContent = subtitle;
}

/* =========================================================
   5. DASHBOARD PAGE RENDERING
========================================================= */

function renderPage(page) {
  currentPage = page;

  document.querySelectorAll(".side-link[data-page]").forEach(button => {
    button.classList.toggle("active", button.dataset.page === page);
  });

  const content = document.getElementById("pageContent");
  if (!content) return;

  const pages = {
    overview: renderOverview,
    profile: renderProfile,
    education: renderEducation,
    skills: renderSkills,
    evidence: renderEvidence,
    pathway: renderPathway,
    passport: renderPassport
  };

  const templatePages = {
    assessment: "assessmentTemplate",
    verification: "verificationTemplate",
    bridging: "bridgingTemplate",
    readiness: "readinessTemplate",
    legal: "legalTemplate",
    opportunities: "opportunitiesTemplate",
    employer: "employerTemplate",
    "post-jobs": "postJobsTemplate",
    candidates: "candidatesTemplate",
    compliance: "complianceTemplate",
    verifier: "verifierTemplate",
    "review-evidence": "reviewEvidenceTemplate",
    admin: "adminTemplate"
  };

  if (pages[page]) {
    pages[page](content);
  } else if (templatePages[page]) {
    renderTemplate(content, templatePages[page]);
  } else {
    renderOverview(content);
    page = "overview";
    currentPage = "overview";
  }

  const labels = {
    overview: [
      "Welcome back, " + (data.profile.name.split(" ")[0] || "there"),
      "Keep your professional story organised and move forward one step at a time."
    ],
    profile: ["My profile", "Tell your professional story and keep your contact details up to date."],
    education: ["Education & credentials", "Record your learning history and qualifications."],
    skills: ["Skills & experience", "Describe what you can do and the experience behind it."],
    evidence: ["Evidence library", "Keep a simple record of documents, links and other supporting evidence."],
    pathway: ["Recognition pathway", "Track useful preparation steps for your qualification-recognition journey."],
    passport: ["Your Skills Passport", "A shareable summary of the information you have added to this demo."],
    assessment: ["Skills assessments", "Try short demonstrations of selected skills."],
    verification: ["Evidence verification", "View the current status of candidate evidence records."],
    bridging: ["Bridging support", "Record possible support needs and next steps."],
    readiness: ["Kenya work-readiness", "Review general work-readiness items."],
    legal: ["Kenya legal guide", "Find official information and useful starting points."],
    opportunities: ["Opportunities", "Explore opportunities entered into this local demonstration."],
    employer: ["Employer dashboard", "View a summary of this demonstration workspace."],
    "post-jobs": ["Post an opportunity", "Create a sample job, fellowship or returnship listing."],
    candidates: ["Candidate matching", "Explore skill matches using the current local demonstration profile."],
    compliance: ["Employer compliance", "Review general hiring considerations."],
    verifier: ["Verifier dashboard", "Review evidence records in this demonstration."],
    "review-evidence": ["Review evidence", "Update the demonstration status of submitted evidence."],
    admin: ["Programme dashboard", "View demonstration indicators for TalentPath."]
  };

  setPageHeading(...(labels[page] || labels.overview));
  updateIdentity();

  renderFeaturePage();
}

function renderTemplate(element, templateId) {
  const template = document.getElementById(templateId);

  if (!(template instanceof HTMLTemplateElement)) {
    element.innerHTML = `<div class="empty-state">This page is being prepared. Check that the HTML template exists.</div>`;
    return;
  }

  element.replaceChildren(template.content.cloneNode(true));
}

/* =========================================================
   6. OVERVIEW PAGE
========================================================= */

function renderOverview(element) {
  const p = progress();
  const profile = data.profile;

  element.innerHTML = `
    <div class="dashboard-grid">
      <div>
        <div class="panel">
          <div class="panel-head">
            <h3>Your candidate profile</h3>
            <button class="action-link" data-page="profile">Edit profile →</button>
          </div>

          <div class="profile-summary">
            <div class="person-avatar">${esc(initials(profile.name))}</div>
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
            <button class="action-link" data-page="pathway">View checklist →</button>
          </div>

          <div class="progress-row">
            <div class="progress-ring" style="--progress:${p * 3.6}deg">
              <strong>${p}%</strong>
            </div>
            <p>
              <b>${data.pathway.filter(item => item.done).length}
              of ${data.pathway.length} steps completed</b><br>
              These are preparation steps only. Completing them does not mean a qualification has been officially recognised.
            </p>
          </div>
        </div>

        <div class="panel">
          <div class="panel-head">
            <h3>Recent qualifications</h3>
            <button class="action-link" data-page="education">Manage →</button>
          </div>

          ${
            data.education.length
              ? `<div class="record-list">
                  ${data.education.slice(0, 3).map(item => `
                    <div class="record-row">
                      <div class="record-icon">▤</div>
                      <div>
                        <b>${esc(item.qualification)}</b>
                        <small>${esc(item.institution)} · ${esc(item.year)}</small>
                      </div>
                      <div class="row-end">${tag(item.status)}</div>
                    </div>
                  `).join("")}
                </div>`
              : emptyState("Add your first qualification.")
          }
        </div>
      </div>

      <div>
        <div class="panel">
          <div class="panel-head"><h3>Quick actions</h3></div>
          <div class="quick-actions">
            <button class="quick-action" data-action="add-education"><span>＋</span>Add qualification</button>
            <button class="quick-action" data-action="add-skill"><span>✳</span>Add a skill</button>
            <button class="quick-action" data-action="add-evidence"><span>⌁</span>Add evidence</button>
            <button class="quick-action" data-page="passport"><span>▧</span>View passport</button>
          </div>
        </div>

        <div class="panel">
          <div class="panel-head"><h3>Suggested next steps</h3></div>
          <div class="task-list">
            ${data.pathway.slice(0, 3).map(item => `
              <div class="task ${item.done ? "done" : ""}">
                <span class="task-check">${item.done ? "✓" : ""}</span>
                <div>
                  <b>${esc(item.title)}</b>
                  <small>${item.done ? "Marked complete" : "You can update this in your pathway"}</small>
                </div>
              </div>
            `).join("")}
          </div>
        </div>

        <div class="notice">
          <b>Important:</b>
          TalentPath is not a credential evaluation service. Always confirm recognition requirements directly with the relevant Kenyan authority or professional regulator.
        </div>
      </div>
    </div>
  `;
}

/* =========================================================
   7. PROFILE PAGE
========================================================= */

function renderProfile(element) {
  const p = data.profile;

  element.innerHTML = `
    <div class="panel">
      <div class="panel-head"><h3>Personal and professional details</h3></div>

      <form id="profileForm">
        <div class="form-grid">
          ${field("Full name", "name", p.name, "text", false)}
          ${field("Professional title", "title", p.title)}
          ${field("Location", "location", p.location)}
          ${field("Email address", "email", p.email, "email")}
          ${field("Phone (optional)", "phone", p.phone, "text", false)}

          <div class="field full">
            <label for="summary">Professional summary</label>
            <textarea id="summary" name="summary">${esc(p.summary)}</textarea>
          </div>
        </div>

        <p class="form-note">
          Only enter information you are comfortable using in this demonstration.
          Do not enter asylum case details, passport numbers or other sensitive identity information.
        </p>

        <button class="btn btn-primary" type="submit">Save profile</button>
      </form>
    </div>
  `;

  document.getElementById("profileForm").addEventListener("submit", event => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    for (const [key, value] of formData.entries()) {
      data.profile[key] = value.trim();
    }

    saveData();
    renderPage("profile");
    notify("Profile saved on this device.");
  });
}

function field(label, name, value = "", type = "text", required = true) {
  return `
    <div class="field">
      <label for="${name}">${label}${required ? " *" : ""}</label>
      <input
        id="${name}"
        name="${name}"
        type="${type}"
        value="${esc(value)}"
        ${required ? "required" : ""}
      >
    </div>
  `;
}

/* =========================================================
   8. EDUCATION PAGE
========================================================= */

function renderEducation(element) {
  element.innerHTML = `
    <div class="section-toolbar">
      <p>List qualifications and learning experiences you want to include.</p>
      <button class="btn btn-primary btn-small" data-action="add-education">＋ Add qualification</button>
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
                ? data.education.map(item => `
                    <tr>
                      <td><b>${esc(item.qualification)}</b></td>
                      <td>${esc(item.institution)}</td>
                      <td>${esc(item.country)}</td>
                      <td>${esc(item.year)}</td>
                      <td>${tag(item.status)}</td>
                      <td>
                        <button class="action-link" data-delete="education" data-id="${item.id}">Remove</button>
                      </td>
                    </tr>
                  `).join("")
                : `<tr><td colspan="6">${emptyState("No qualifications added yet.")}</td></tr>`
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

/* =========================================================
   9. SKILLS PAGE
========================================================= */

function renderSkills(element) {
  element.innerHTML = `
    <div class="section-toolbar">
      <p>Add technical, professional and transferable skills.</p>
      <button class="btn btn-primary btn-small" data-action="add-skill">＋ Add skill</button>
    </div>

    <div class="panel">
      <div class="record-list">
        ${
          data.skills.length
            ? data.skills.map(item => `
                <div class="record-row">
                  <div class="record-icon">✳</div>
                  <div>
                    <b>${esc(item.name)}</b>
                    <small>
                      ${esc(item.level)} · ${esc(item.years || "—")} years experience ·
                      ${esc(item.description || "")}
                    </small>
                    <small>
                      ${
                        item.assessmentPassed
                          ? '<span class="tag reviewed">Demo assessment passed</span>'
                          : '<span class="tag pending">Self-reported</span>'
                      }
                    </small>
                  </div>
                  <div class="row-end">
                    <button class="action-link" data-delete="skills" data-id="${item.id}">Remove</button>
                  </div>
                </div>
              `).join("")
            : emptyState("Add skills you would like to demonstrate.")
        }
      </div>
    </div>

    <p class="form-note">
      A passed TalentPath demonstration assessment is not an external professional certification.
    </p>
  `;
}

/* =========================================================
   10. EVIDENCE PAGE
========================================================= */

function renderEvidence(element) {
  element.innerHTML = `
    <div class="notice">
      <b>Evidence privacy:</b>
      This prototype stores only the details and links you enter in this browser.
      It does not upload files to a secure server. Do not add confidential documents or sensitive personal information.
    </div>

    <div class="section-toolbar">
      <p>Record certificates, work samples, references or portfolio links.</p>
      <button class="btn btn-primary btn-small" data-action="add-evidence">＋ Add evidence</button>
    </div>

    <div class="panel">
      <div class="record-list">
        ${
          data.evidence.length
            ? data.evidence.map(item => `
                <div class="record-row">
                  <div class="record-icon">⌁</div>
                  <div>
                    <b>${esc(item.title)}</b>
                    <small>
                      ${esc(item.type)}
                      ${item.url ? " · " + esc(item.url) : ""}
                      <br>${esc(item.notes || "")}
                    </small>
                  </div>
                  <div class="row-end">
                    ${tag(item.status)}
                    <br>
                    <button class="action-link" data-delete="evidence" data-id="${item.id}">Remove</button>
                  </div>
                </div>
              `).join("")
            : emptyState("No evidence records yet.")
        }
      </div>
    </div>
  `;
}

/* =========================================================
   11. RECOGNITION PATHWAY PAGE
========================================================= */

function renderPathway(element) {
  const p = progress();

  element.innerHTML = `
    <div class="panel">
      <div class="panel-head">
        <div>
          <h3>Your preparation checklist</h3>
          <p class="small-muted">Tick a step when you have completed it.</p>
        </div>
        <div class="tag">${p}% complete</div>
      </div>

      <div class="pathway-list">
        ${data.pathway.map(item => `
          <label class="pathway-item ${item.done ? "complete" : ""}">
            <input type="checkbox" data-pathway="${item.id}" ${item.done ? "checked" : ""}>
            <span>
              <b>${esc(item.title)}</b>
              <p>${esc(item.description)}</p>
            </span>
          </label>
        `).join("")}
      </div>
    </div>

    <div class="notice">
      <b>Kenya-specific reminder:</b>
      The correct route depends on the qualification and profession.
      For foreign academic qualifications, check the Commission for University Education (CUE) guidance where applicable.
      Regulated professions may have their own councils or boards.
      Confirm the latest requirements with the relevant official body.
      This checklist is general guidance, not a determination of eligibility.
    </div>
  `;
}

/* =========================================================
   12. SKILLS PASSPORT PAGE
========================================================= */

function renderPassport(element) {
  const p = data.profile;

  element.innerHTML = `
    <div class="notice">
      <b>Demo Skills Passport:</b>
      This is a candidate-created summary, not an official credential,
      certificate, professional licence or verified assessment.
    </div>

    <div class="passport-sheet" id="passportPrint">
      <div class="passport-sheet-top">
        <div>
          <div class="eyebrow">TALENTPATH · SKILLS PASSPORT</div>
          <h2>${esc(p.name || "Candidate name")}</h2>
          <p>${esc(p.title || "Professional profile")} · ${esc(p.location || "")}</p>
        </div>
        <span class="status-pill status-demo">CANDIDATE SUMMARY</span>
      </div>

      <div class="passport-sheet-body">
        <div class="passport-block">
          <h4>PROFESSIONAL SUMMARY</h4>
          <p>${esc(p.summary || "No summary added yet.")}</p>
        </div>

        <div class="passport-block">
          <h4>CONTACT</h4>
          <p>${esc(p.email || "")} ${p.phone ? " · " + esc(p.phone) : ""}</p>
        </div>

        <div class="passport-block">
          <h4>EDUCATION & QUALIFICATIONS (${data.education.length})</h4>
          ${
            data.education.length
              ? data.education.map(item => `
                  <p><b>${esc(item.qualification)}</b> — ${esc(item.institution)},
                  ${esc(item.country)} (${esc(item.year)}) · ${esc(item.status)}</p>
                `).join("")
              : "<p>No qualifications recorded.</p>"
          }
        </div>

        <div class="passport-block">
          <h4>SKILLS (${data.skills.length})</h4>
          <div class="passport-tags">
            ${
              data.skills.length
                ? data.skills.map(item => `<span>${esc(item.name)} · ${esc(item.level)}</span>`).join("")
                : "<p>No skills recorded.</p>"
            }
          </div>
        </div>

        <div class="passport-block">
          <h4>EVIDENCE RECORDS (${data.evidence.length})</h4>
          ${
            data.evidence.length
              ? data.evidence.map(item => `
                  <p><b>${esc(item.title)}</b> — ${esc(item.type)} · ${esc(item.status)}</p>
                `).join("")
              : "<p>No evidence recorded.</p>"
          }
        </div>

        <div class="passport-block">
          <h4>RECOGNITION PREPARATION</h4>
          <p>
            ${data.pathway.filter(item => item.done).length} of ${data.pathway.length}
            general preparation steps marked complete (${progress()}%).
            This does not indicate official recognition.
          </p>
        </div>
      </div>
    </div>

    <div class="hero-actions" style="margin-top:17px;justify-content:center">
      <button class="btn btn-primary" id="printPassport">Print / Save as PDF</button>
      <button class="btn btn-outline" id="exportPassport">Export data (JSON)</button>
    </div>
  `;

  document.getElementById("printPassport").addEventListener("click", () => window.print());
  document.getElementById("exportPassport").addEventListener("click", exportData);
}

/* =========================================================
   13. ADD RECORD MODAL
========================================================= */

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

  const config = configs[kind];
  if (!config) return;

  document.getElementById("modalTitle").textContent = config.title;

  document.getElementById("modalBody").innerHTML = `
    <form id="recordForm">
      <div class="form-grid">
        ${config.fields.map(([name, label, type, options]) => {
          if (type === "select") {
            return `
              <div class="field">
                <label for="m_${name}">${label} *</label>
                <select id="m_${name}" name="${name}" required>
                  ${options.map(option => `<option>${esc(option)}</option>`).join("")}
                </select>
              </div>
            `;
          }

          if (type === "textarea") {
            return `
              <div class="field full">
                <label for="m_${name}">${label}</label>
                <textarea id="m_${name}" name="${name}"></textarea>
              </div>
            `;
          }

          const optional = ["url", "years"].includes(name);

          return `
            <div class="field">
              <label for="m_${name}">${label}${optional ? "" : " *"}</label>
              <input
                id="m_${name}"
                name="${name}"
                type="${type}"
                ${optional ? "" : "required"}
              >
            </div>
          `;
        }).join("")}
      </div>

      <div class="modal-actions">
        <button type="button" class="btn btn-outline" id="cancelModal">Cancel</button>
        <button type="submit" class="btn btn-primary">Save record</button>
      </div>
    </form>
  `;

  document.getElementById("modalBackdrop").classList.remove("hidden");
  document.getElementById("cancelModal").onclick = closeModal;

  document.getElementById("recordForm").onsubmit = event => {
    event.preventDefault();

    const object = Object.fromEntries(new FormData(event.currentTarget).entries());
    object.id = Date.now();

    if (kind === "education" || kind === "evidence") {
      object.status = object.status || "Self-reported";
    }

    data[kind].push(object);

    saveData();
    closeModal();
    renderPage(currentPage);
    notify("Record added successfully.");
  };
}

function closeModal() {
  document.getElementById("modalBackdrop")?.classList.add("hidden");
}

/* =========================================================
   14. EXPORT DATA
========================================================= */

function exportData() {
  const blob = new Blob([
    JSON.stringify({
      product: "TalentPath demo Skills Passport",
      exportedAt: new Date().toISOString(),
      notice: "Candidate-entered demonstration data; not official verification.",
      ...data
    }, null, 2)
  ], { type: "application/json" });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "talentpath-skills-passport.json";
  link.click();

  URL.revokeObjectURL(url);
  notify("Your data export has been prepared.");
}

/* =========================================================
   15. SKILLS ASSESSMENT QUESTIONS
========================================================= */

const assessmentQuestions = {
  digital: [
    {
      question: "Which application is commonly used to create spreadsheets?",
      options: ["Microsoft Excel", "Microsoft Paint", "VLC Player", "Calculator"],
      answer: 0
    },
    {
      question: "What is a strong password?",
      options: ["123456", "Your first name", "A unique mix of letters, numbers and symbols", "Your birthday"],
      answer: 2
    },
    {
      question: "What should you do before opening an unknown email attachment?",
      options: ["Open it immediately", "Check the sender and whether it is expected", "Forward it to everyone", "Disable security settings"],
      answer: 1
    },
    {
      question: "Which tool is commonly used for online meetings?",
      options: ["Zoom", "Notepad", "Paint", "File Explorer"],
      answer: 0
    }
  ],

  communication: [
    {
      question: "What is active listening?",
      options: ["Interrupting frequently", "Paying attention and checking understanding", "Ignoring the speaker", "Changing the subject"],
      answer: 1
    },
    {
      question: "What is a professional response to feedback?",
      options: ["Become defensive", "Ignore it", "Listen and consider how to improve", "Blame another person"],
      answer: 2
    },
    {
      question: "What should a clear work email include?",
      options: ["A useful subject and clear message", "Only emojis", "No explanation", "Unrelated information"],
      answer: 0
    },
    {
      question: "If instructions are unclear, what should you do?",
      options: ["Guess without asking", "Ask a respectful clarifying question", "Ignore the task", "Blame your colleague"],
      answer: 1
    }
  ]
};

function startAssessment(type) {
  const questions = assessmentQuestions[type];
  if (!questions) return;

  const title = type === "digital" ? "Digital skills assessment" : "Communication skills assessment";

  document.getElementById("modalTitle").textContent = title;

  document.getElementById("modalBody").innerHTML = `
    <form id="assessmentForm">
      <p class="form-note">
        Answer all four questions. A score of 3 out of 4 is a pass in this demonstration.
        This is a practice assessment, not an independent professional certification.
      </p>

      ${questions.map((question, index) => `
        <div class="panel" style="margin-bottom:14px">
          <b>${index + 1}. ${esc(question.question)}</b>

          <div class="task-list">
            ${question.options.map((option, optionIndex) => `
              <label class="pathway-item">
                <input
                  type="radio"
                  name="question${index}"
                  value="${optionIndex}"
                  required
                >
                <span>${esc(option)}</span>
              </label>
            `).join("")}
          </div>
        </div>
      `).join("")}

      <div class="modal-actions">
        <button type="button" class="btn btn-outline" id="cancelModal">Cancel</button>
        <button type="submit" class="btn btn-primary">Submit answers</button>
      </div>
    </form>
  `;

  document.getElementById("modalBackdrop").classList.remove("hidden");
  document.getElementById("cancelModal").onclick = closeModal;

  document.getElementById("assessmentForm").onsubmit = event => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    let score = 0;

    questions.forEach((question, index) => {
      if (Number(formData.get(`question${index}`)) === question.answer) {
        score++;
      }
    });

    const passed = score >= 3;

    const result = {
      id: Date.now(),
      type,
      score,
      total: questions.length,
      passed,
      date: new Date().toISOString()
    };

    data.assessments.push(result);

    if (passed) {
      const skillName = type === "digital" ? "Digital skills" : "Communication";
      const existingSkill = data.skills.find(skill =>
        canonicalSkill(skill.name) === canonicalSkill(skillName)
      );

      if (existingSkill) {
        existingSkill.assessmentPassed = true;
        existingSkill.assessmentScore = score;
      } else {
        data.skills.push({
          id: Date.now() + 1,
          name: skillName,
          level: "Intermediate",
          years: "0",
          description: "Demonstrated in a TalentPath practice assessment.",
          assessmentPassed: true,
          assessmentScore: score
        });
      }
    }

    saveData();
    closeModal();
    renderPage("assessment");

    notify(passed ? "Practice assessment passed!" : "Assessment submitted. You can try again.");
  };
}

/* =========================================================
   16. ASSESSMENT RESULTS
========================================================= */

function renderAssessmentResults() {
  const container = document.getElementById("assessmentResults");
  if (!container) return;

  container.innerHTML = `
    <div class="panel">
      <div class="panel-head"><h3>Your assessment history</h3></div>

      ${
        data.assessments.length
          ? `<div class="record-list">
              ${[...data.assessments].reverse().map(item => `
                <div class="record-row">
                  <div class="record-icon">✳</div>
                  <div>
                    <b>${item.type === "digital" ? "Digital skills" : "Communication skills"}</b>
                    <small>${formatDate(item.date)} · Score: ${item.score}/${item.total}</small>
                  </div>
                  <div class="row-end">
                    ${item.passed
                      ? '<span class="tag reviewed">Demo assessment passed</span>'
                      : '<span class="tag pending">Not passed</span>'}
                  </div>
                </div>
              `).join("")}
            </div>`
          : emptyState("You have not completed an assessment yet.")
      }

      <p class="form-note">
        These are TalentPath practice assessment results. They are not third-party verified qualifications.
      </p>
    </div>
  `;
}

/* =========================================================
   17. EVIDENCE VERIFICATION
========================================================= */

function renderVerification() {
  const pending = data.evidence.filter(item =>
    ["Submitted", "Self-reported", "Pending"].includes(item.status)
  ).length;

  const approved = data.evidence.filter(item => item.status === "Approved").length;

  const attention = data.evidence.filter(item => item.status === "Needs attention").length;

  setText("pendingEvidenceCount", pending);
  setText("approvedEvidenceCount", approved);
  setText("rejectedEvidenceCount", attention);

  const list = document.getElementById("verificationList");
  if (!list) return;

  list.innerHTML = data.evidence.length
    ? data.evidence.map(item => `
        <div class="record-row">
          <div class="record-icon">⌁</div>
          <div>
            <b>${esc(item.title)}</b>
            <small>${esc(item.type)} · ${esc(item.notes || "")}</small>
          </div>
          <div class="row-end">${tag(item.status)}</div>
        </div>
      `).join("")
    : emptyState("There are no evidence records yet.");
}

function renderEvidenceReview() {
  const list = document.getElementById("evidenceReviewList");
  if (!list) return;

  list.innerHTML = data.evidence.length
    ? data.evidence.map(item => `
        <div class="record-row">
          <div class="record-icon">⌁</div>
          <div>
            <b>${esc(item.title)}</b>
            <small>${esc(item.type)} · ${esc(item.notes || "")}</small>
            <small>Current status: ${esc(item.status)}</small>
          </div>
          <div class="row-end">
            <button class="btn btn-primary btn-small"
              data-review="approved" data-id="${item.id}">Approve (demo)</button>
            <button class="btn btn-outline btn-small"
              data-review="attention" data-id="${item.id}">Needs attention</button>
          </div>
        </div>
      `).join("")
    : emptyState("There are no evidence records to review.");
}

function updateEvidenceStatus(id, status) {
  const item = data.evidence.find(record => record.id === id);
  if (!item) return;

  item.status = status;
  item.reviewedAt = new Date().toISOString();

  saveData();
  renderPage(currentPage);
  notify("Evidence status updated in this demonstration.");
}

/* =========================================================
   18. BRIDGING SUPPORT REQUESTS
========================================================= */

function renderBridgingRequests() {
  const list = document.getElementById("bridgingRequestsList");
  if (!list) return;

  list.innerHTML = data.bridgingRequests.length
    ? [...data.bridgingRequests].reverse().map(item => `
        <div class="record-row">
          <div class="record-icon">↗</div>
          <div>
            <b>${esc(item.type)}</b>
            <small>${esc(item.reason)}</small>
            <small>${formatDate(item.date)}</small>
          </div>
          <div class="row-end">${tag(item.status)}</div>
        </div>
      `).join("")
    : emptyState("No bridging support requests have been recorded.");
}

/* =========================================================
   19. WORK-READINESS CHECKLIST
========================================================= */

function renderReadiness() {
  const keys = ["registration", "kra", "payment", "permit", "contract"];
  const percentage = readinessPercentage();

  keys.forEach(key => {
    const checkbox = document.querySelector(`[data-readiness="${key}"]`);
    if (checkbox) checkbox.checked = Boolean(data.readiness[key]);
  });

  const progressElement = document.getElementById("readinessProgress");

  if (progressElement) {
    progressElement.innerHTML = `
      <div class="progress-row">
        <div class="progress-ring" style="--progress:${percentage * 3.6}deg">
          <strong>${percentage}%</strong>
        </div>
        <p><b>${keys.filter(key => data.readiness[key]).length} of 5 items marked complete</b></p>
      </div>
    `;
  }

  setText("readinessPercentage", `${percentage}%`);
}

/* =========================================================
   20. OPPORTUNITIES
========================================================= */

function renderOpportunities() {
  const list = document.getElementById("opportunitiesList");
  if (!list) return;

  list.innerHTML = data.opportunities.length
    ? [...data.opportunities].reverse().map(item => `
        <div class="record-row">
          <div class="record-icon">↗</div>
          <div>
            <b>${esc(item.title)}</b>
            <small>${esc(item.type)} · Skills: ${esc(item.skills)}</small>
            <small>${esc(item.description)}</small>
          </div>
          <div class="row-end">
            <span class="tag">${esc(item.type)}</span>
          </div>
        </div>
      `).join("")
    : emptyState("No opportunities have been posted in this demonstration yet.");
}

/* =========================================================
   21. SKILL MATCHING
========================================================= */

function canonicalSkill(value = "") {
  const text = String(value).toLowerCase().trim();

  const groups = [
    {
      name: "communication",
      words: ["communication", "communications", "people skills", "interpersonal skills", "customer service"]
    },
    {
      name: "data analysis",
      words: ["data analysis", "data analytics", "spreadsheets", "spreadsheet", "excel", "reporting"]
    },
    {
      name: "programming",
      words: ["programming", "software development", "coding", "web development", "javascript", "python"]
    },
    {
      name: "project coordination",
      words: ["project management", "project coordination", "project coordinator", "project planning"]
    },
    {
      name: "digital skills",
      words: ["digital skills", "computer skills", "digital literacy", "computer literacy"]
    }
  ];

  for (const group of groups) {
    if (group.words.some(word => text.includes(word))) {
      return group.name;
    }
  }

  return text;
}

function splitRequiredSkills(value = "") {
  return String(value)
    .split(/[,;\n]/)
    .map(skill => canonicalSkill(skill))
    .filter(Boolean);
}

function skillMatchPercent(requiredText, candidateSkills = data.skills) {
  const required = [...new Set(splitRequiredSkills(requiredText))];

  if (!required.length) return 0;

  const candidate = candidateSkills.map(skill => canonicalSkill(skill.name));

  const matched = required.filter(skill =>
    candidate.some(candidateSkill =>
      candidateSkill === skill ||
      candidateSkill.includes(skill) ||
      skill.includes(candidateSkill)
    )
  );

  return Math.round(matched.length / required.length * 100);
}

function candidateIsWorkReady() {
  return Object.values(data.readiness).every(Boolean);
}

function candidateHasAssessment() {
  return data.skills.some(skill => skill.assessmentPassed === true);
}

/* =========================================================
   22. CANDIDATE MATCHING PAGE
========================================================= */

function renderCandidates() {
  const list = document.getElementById("candidateResults");
  if (!list) return;

  const filterInput = document.getElementById("candidateSkillFilter");
  const verifiedOnly = document.getElementById("verifiedOnly");
  const workReadyOnly = document.getElementById("workReadyOnly");

  const filter = filterInput?.value || "";
  const requireAssessment = Boolean(verifiedOnly?.checked);
  const requireReadiness = Boolean(workReadyOnly?.checked);

  const matchesFilter = !filter || data.skills.some(skill =>
    canonicalSkill(skill.name).includes(canonicalSkill(filter))
  );

  const assessmentMatch = !requireAssessment || candidateHasAssessment();
  const readinessMatch = !requireReadiness || candidateIsWorkReady();

  if (!matchesFilter || !assessmentMatch || !readinessMatch) {
    list.innerHTML = emptyState("No candidate matches the selected filters.");
    return;
  }

  list.innerHTML = `
    <div class="panel">
      <div class="record-row">
        <div class="person-avatar">${esc(initials(data.profile.name))}</div>
        <div>
          <b>${esc(data.profile.name)}</b>
          <small>${esc(data.profile.title)} · ${esc(data.profile.location)}</small>
          <small>${data.skills.length} skills listed · ${candidateHasAssessment() ? "Practice assessment passed" : "No practice assessment passed"}</small>
          <small>Work-readiness checklist: ${readinessPercentage()}%</small>
        </div>
        <div class="row-end"><span class="tag">Demo candidate</span></div>
      </div>
    </div>

    <div class="panel">
      <div class="panel-head"><h3>Opportunity skill matches</h3></div>
      ${
        data.opportunities.length
          ? data.opportunities.map(item => {
              const percentage = skillMatchPercent(item.skills);

              return `
                <div class="record-row">
                  <div class="record-icon">↗</div>
                  <div>
                    <b>${esc(item.title)}</b>
                    <small>${esc(item.type)} · Required skills: ${esc(item.skills)}</small>
                    <small>Skill match: <b>${percentage}%</b></small>
                    <div class="progress-row">
                      <div class="progress-ring" style="--progress:${percentage * 3.6}deg">
                        <strong>${percentage}%</strong>
                      </div>
                    </div>
                  </div>
                </div>
              `;
            }).join("")
          : emptyState("Post an opportunity to see skill-match percentages.")
      }
    </div>

    <p class="form-note">
      This page uses only the candidate profile saved in this browser. It is not a live multi-user applicant database.
      Match percentages compare listed skill names; they do not measure actual ability.
    </p>
  `;
}

/* =========================================================
   23. EMPLOYER DASHBOARD
========================================================= */

function renderEmployer() {
  setText("employerOpportunityCount", data.opportunities.length);
  setText("employerCandidateCount", 1);
  setText("employerEvidenceCount", data.evidence.length);
  setText("employerReadinessCount", `${readinessPercentage()}%`);
}

/* =========================================================
   24. VERIFIER DASHBOARD
========================================================= */

function renderVerifier() {
  const pending = data.evidence.filter(item =>
    ["Submitted", "Self-reported", "Pending"].includes(item.status)
  ).length;

  const approved = data.evidence.filter(item => item.status === "Approved").length;
  const attention = data.evidence.filter(item => item.status === "Needs attention").length;

  setText("verifierPendingCount", pending);
  setText("verifierApprovedCount", approved);
  setText("verifierAttentionCount", attention);
}

/* =========================================================
   25. PROGRAMME ADMIN DASHBOARD
========================================================= */

function renderAdmin() {
  setText("adminCandidates", 1);
  setText("adminEvidence", data.evidence.length);
  setText("adminAssessments", data.assessments.length);
  setText("adminReadiness", `${readinessPercentage()}%`);

  const sdgList = document.getElementById("adminSdgResults");

  if (sdgList) {
    sdgList.innerHTML = `
      <div class="record-row">
        <div class="record-icon">04</div>
        <div>
          <b>SDG 4 — Quality Education</b>
          <small>${data.assessments.length} practice assessments recorded in this browser.</small>
        </div>
      </div>

      <div class="record-row">
        <div class="record-icon">08</div>
        <div>
          <b>SDG 8 — Decent Work and Economic Growth</b>
          <small>${data.opportunities.length} sample opportunities posted.</small>
        </div>
      </div>

      <div class="record-row">
        <div class="record-icon">10</div>
        <div>
          <b>SDG 10 — Reduced Inequalities</b>
          <small>${data.skills.length} skills listed in the current demonstration profile.</small>
        </div>
      </div>

      <div class="record-row">
        <div class="record-icon">16</div>
        <div>
          <b>SDG 16 — Peace, Justice and Strong Institutions</b>
          <small>${data.evidence.filter(item => item.status === "Approved").length} evidence records marked approved in this demonstration.</small>
        </div>
      </div>

      <div class="record-row">
        <div class="record-icon">17</div>
        <div>
          <b>SDG 17 — Partnerships for the Goals</b>
          <small>${data.bridgingRequests.length} bridging support requests recorded.</small>
        </div>
      </div>
    `;
  }

  const notice = document.getElementById("adminDemoNotice");

  if (notice) {
    notice.textContent =
      "Prototype indicators only. These figures come from demonstration data saved in this browser and are not measured real-world impact.";
  }
}

/* =========================================================
   26. RENDER THE FEATURE PAGES
========================================================= */

function renderFeaturePage() {
  switch (currentPage) {
    case "assessment":
      renderAssessmentResults();
      break;

    case "verification":
      renderVerification();
      break;

    case "bridging":
      renderBridgingRequests();
      break;

    case "readiness":
      renderReadiness();
      break;

    case "opportunities":
      renderOpportunities();
      break;

    case "employer":
      renderEmployer();
      break;

    case "candidates":
      renderCandidates();
      break;

    case "verifier":
      renderVerifier();
      break;

    case "review-evidence":
      renderEvidenceReview();
      break;

    case "admin":
      renderAdmin();
      break;
  }
}

function setText(id, value) {
  const element = document.getElementById(id);
  if (element) element.textContent = value;
}

/* =========================================================
   27. FORM SUBMISSIONS FOR FEATURE PAGES
========================================================= */

document.addEventListener("submit", event => {
  if (event.target.id === "bridgingRequestForm") {
    event.preventDefault();

    const formData = new FormData(event.target);

    data.bridgingRequests.push({
      id: Date.now(),
      type: formData.get("supportType"),
      reason: formData.get("supportReason"),
      status: "Received (demo)",
      date: new Date().toISOString()
    });

    saveData();
    renderPage("bridging");
    notify("Bridging support request recorded.");
  }

  if (event.target.id === "jobPostForm") {
    event.preventDefault();

    const formData = new FormData(event.target);

    data.opportunities.push({
      id: Date.now(),
      title: formData.get("title"),
      type: formData.get("type"),
      skills: formData.get("skills"),
      description: formData.get("description"),
      date: new Date().toISOString()
    });

    saveData();
    renderPage("opportunities");
    notify("Opportunity added to the demonstration.");
  }
});

/* =========================================================
   28. MAIN CLICK EVENT LISTENER
========================================================= */

document.addEventListener("click", event => {
  const view = event.target.closest("[data-view]");

  if (view) {
    event.preventDefault();

    if (view.dataset.view === "home") {
      showPublic();
    } else {
      showApp("overview");
    }

    return;
  }

  const page = event.target.closest("[data-page]");

  if (page) {
    renderPage(page.dataset.page);
    document.getElementById("sidebar")?.classList.remove("open");
    return;
  }

  const action = event.target.closest("[data-action]");

  if (action) {
    if (action.dataset.action === "start-assessment") {
      startAssessment(action.dataset.assessment);
      return;
    }

    openModal(action.dataset.action.replace("add-", ""));
    return;
  }

  const review = event.target.closest("[data-review]");

  if (review) {
    const id = Number(review.dataset.id);
    const status = review.dataset.review === "approved"
      ? "Approved"
      : "Needs attention";

    updateEvidenceStatus(id, status);
    return;
  }

  const del = event.target.closest("[data-delete]");

  if (del) {
    const key = del.dataset.delete;
    const id = Number(del.dataset.id);

    if (confirm("Remove this record?")) {
      data[key] = data[key].filter(item => item.id !== id);

      saveData();
      renderPage(currentPage);
      notify("Record removed.");
    }

    return;
  }

  const stage = event.target.closest("[data-stage]");

  if (stage) {
    renderJourney(Number(stage.dataset.stage));
    return;
  }

  const scroll = event.target.closest("[data-scroll]");

  if (scroll) {
    event.preventDefault();

    document.getElementById("publicSite")?.classList.remove("hidden");
    document.getElementById("appShell")?.classList.add("hidden");

    const nav = document.getElementById("mainNav");
    if (nav) nav.style.display = "";

    const targetId = scroll.dataset.scroll;
    const targetSection = document.getElementById(targetId);

    if (targetSection) {
      document.querySelectorAll(".main-nav a[data-scroll]").forEach(link => {
        link.classList.remove("active");
      });

      scroll.classList.add("active");

      targetSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    } else {
      console.error("Section not found:", targetId);
    }

    nav?.classList.remove("open");
  }
});

/* =========================================================
   29. CHECKBOXES AND FILTERS
========================================================= */

document.addEventListener("change", event => {
  if (event.target.matches("[data-pathway]")) {
    const item = data.pathway.find(
      record => record.id === Number(event.target.dataset.pathway)
    );

    if (item) {
      item.done = event.target.checked;

      saveData();
      renderPage("pathway");
      notify("Pathway progress updated.");
    }
  }

  if (event.target.matches("[data-readiness]")) {
    const key = event.target.dataset.readiness;

    if (Object.prototype.hasOwnProperty.call(data.readiness, key)) {
      data.readiness[key] = event.target.checked;

      saveData();
      renderPage("readiness");
      notify("Work-readiness checklist updated.");
    }
  }

  if (
    event.target.matches("#verifiedOnly") ||
    event.target.matches("#workReadyOnly")
  ) {
    renderCandidates();
  }
});

document.addEventListener("input", event => {
  if (event.target.matches("#candidateSkillFilter")) {
    renderCandidates();
  }
});

/* =========================================================
   30. JOURNEY SECTION
========================================================= */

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

  const stage = stages[index];
  if (!stage) return;

  document.querySelectorAll(".journey-tab").forEach(button => {
    button.classList.toggle("active", Number(button.dataset.stage) === index);
  });

  const detail = document.getElementById("journeyDetail");
  if (!detail) return;

  detail.innerHTML = `
    <div class="journey-number">0${index + 1} / 05</div>
    <div class="journey-illustration">${stage[3]}</div>
    <h3>${stage[0]}</h3>
    <p>${stage[1]}</p>
    <div class="detail-foot">
      <span>${stage[2]}</span>
      <span>→</span>
    </div>
  `;
}

/* =========================================================
   31. MENU AND MODAL BUTTONS
========================================================= */

document.getElementById("mobileMenu")?.addEventListener("click", () => {
  document.getElementById("mainNav")?.classList.toggle("open");
});

document.getElementById("appMenu")?.addEventListener("click", () => {
  document.getElementById("sidebar")?.classList.toggle("open");
});

document.getElementById("closeModal")?.addEventListener("click", closeModal);

document.getElementById("modalBackdrop")?.addEventListener("click", event => {
  if (event.target.id === "modalBackdrop") {
    closeModal();
  }
});

document.getElementById("exportTop")?.addEventListener("click", exportData);

/* =========================================================
   32. INITIALISE TALENTPATH
========================================================= */

renderJourney(0);
updateIdentity();

/* Open the dashboard's default page when requested by the HTML. */



/* =========================================================
   33. TALENTPATH AI ASSISTANT
========================================================= */

const aiChatLauncher = document.getElementById("aiChatLauncher");
const aiChatWindow = document.getElementById("aiChatWindow");
const aiChatClose = document.getElementById("aiChatClose");
const aiChatForm = document.getElementById("aiChatForm");
const aiChatInput = document.getElementById("aiChatInput");
const aiChatMessages = document.getElementById("aiChatMessages");
const aiChatSend = document.getElementById("aiChatSend");

const aiChatHistory = [];

function addAIMessage(message, sender) {
  const messageElement = document.createElement("div");

  messageElement.className = `ai-message ${sender}`;
  messageElement.textContent = message;

  aiChatMessages.appendChild(messageElement);
  aiChatMessages.scrollTop = aiChatMessages.scrollHeight;

  return messageElement;
}

// Open the chat window
aiChatLauncher?.addEventListener("click", () => {
  aiChatWindow?.classList.add("open");
  aiChatInput?.focus();
});

// Close the chat window
aiChatClose?.addEventListener("click", () => {
  aiChatWindow?.classList.remove("open");
});

// Send a question to TalentPath AI
aiChatForm?.addEventListener("submit", async (event) => {
  event.preventDefault();

  const message = aiChatInput.value.trim();

  if (!message) return;

  // Display the user's question
  addAIMessage(message, "user");

  // Clear the input
  aiChatInput.value = "";

  // Prevent multiple requests
  aiChatSend.disabled = true;
  aiChatSend.textContent = "Sending...";

  const loadingMessage = addAIMessage(
    "TalentPath AI is thinking...",
    "assistant"
  );

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        message,
        history: aiChatHistory
      })
    });

    const responseText = await response.text();

let result = {};

try {
  result = responseText ? JSON.parse(responseText) : {};
} catch {
  throw new Error(
    `The server returned an invalid response (HTTP ${response.status}).`
  );
}

if (!response.ok) {
  throw new Error(
    result.error || `The AI service returned HTTP ${response.status}.`
  );
}

if (!result.answer) {
  throw new Error("The AI service returned no answer. Please try again.");
}

    // Remove the loading message
    loadingMessage.remove();

    // Display the AI response
    addAIMessage(result.answer, "assistant");

    // Save the conversation for context
    aiChatHistory.push(
      { role: "user", content: message },
      { role: "assistant", content: result.answer }
    );

    // Keep recent conversation history
    if (aiChatHistory.length > 8) {
      aiChatHistory.splice(0, aiChatHistory.length - 8);
    }

  } catch (error) {
    loadingMessage.remove();

    addAIMessage(
      error.message || "Something went wrong. Please try again.",
      "error"
    );

  } finally {
    aiChatSend.disabled = false;
    aiChatSend.textContent = "Send";
    aiChatInput.focus();
  }
});
