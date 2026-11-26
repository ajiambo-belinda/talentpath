# TalentPath
### Unlocking Displaced Talent: Pathways for Skilled Refugees

**TalentPath** is a digital platform concept designed to help skilled refugees in Kenya document their qualifications, demonstrate their abilities, understand professional recognition pathways, and access employment opportunities.

The platform addresses the challenges faced by skilled refugees who may have valuable education and work experience but lack access to recognised documentation, professional networks, or clear pathways into the labour market.

## The Problem

Many skilled refugees face barriers when trying to continue their careers in a new country. These barriers may include:

- Missing or unavailable academic certificates and professional documents.
- Difficulty demonstrating skills gained through informal work and experience.
- Limited access to qualification recognition and bridging opportunities.
- Uncertainty about employment readiness and relevant compliance requirements.
- Limited visibility to employers seeking skilled and diverse talent.

As a result, capable individuals may struggle to access opportunities that match their abilities.

## Our Solution

TalentPath provides a guided digital experience where users can build a professional profile, document their education and skills, submit alternative evidence, complete practice assessments, explore recognition pathways, and discover employment opportunities.

It also includes demonstration workspaces for employers, verifiers, and programme administrators.

## Target Users

1. **Skilled refugees:** People who want to document their qualifications, demonstrate their skills, and explore professional opportunities in Kenya.
2. **Employers:** Organisations interested in discovering skilled and diverse talent.
3. **Verifiers:** Demonstration users who review submitted evidence.
4. **Programme administrators:** Users who monitor demonstration activity and programme indicators.

## Key Features

### 1. Skills Passport
- Create and manage a professional profile.
- Record education and qualifications.
- List skills, experience, and projects.
- Present professional information in one place.

### 2. Evidence Library
- Add alternative evidence such as portfolios, reference letters, and supporting documents.
- Organise evidence records.
- Track demonstration review statuses.

### 3. Skills Assessment
- Digital skills practice assessment.
- Communication skills practice assessment.
- Four questions per assessment.
- Demonstration scoring and practice skill badges.

### 4. Verification Workspace
- Review submitted evidence.
- Approve or request attention for evidence records.
- Track demonstration verification statuses.

### 5. Recognition and Bridging Support
- Explore qualification recognition pathways.
- Access guidance relating to relevant Kenyan institutions.
- Submit requests for bridging courses, learning tools, fee support guidance, mentorship, and professional training.

### 6. Work-Readiness and Legal Guidance
- Interactive five-step work-readiness checklist.
- Guidance covering refugee registration, KRA PIN, payment arrangements, work authorisation where applicable, and employment contracts.
- Links to relevant official resources and legal guidance.

### 7. Employer Workspace
- Post jobs, fellowships, and returnships.
- Discover candidate profiles.
- Filter candidates using skills, practice assessment status, and work-readiness indicators.
- Access an employer hiring compliance checklist.

### 8. Programme Impact Dashboard
- View demonstration candidate statistics.
- Track evidence submissions and assessments.
- Monitor work-readiness progress.
- Display activity indicators associated with SDGs 4, 8, 10, 16, and 17.

## Sustainable Development Goals

TalentPath supports the following Sustainable Development Goals:

| SDG | Goal | Project contribution |
|---|---|---|
| 4 | Quality Education | Recognising different learning pathways and supporting skills development. |
| 8 | Decent Work and Economic Growth | Improving visibility and access to employment opportunities. |
| 10 | Reduced Inequalities | Supporting inclusion of skilled refugees in the labour market. |
| 16 | Peace, Justice and Strong Institutions | Encouraging transparent documentation and recognition pathways. |
| 17 | Partnerships for the Goals | Encouraging collaboration between employers, learning providers, and support organisations. |

## Technology Stack

TalentPath is built as a frontend demonstration prototype using:

- **HTML5** – page structure and content.
- **CSS3** – styling, layout, and responsive design.
- **Vanilla JavaScript** – navigation, assessments, forms, filtering, and interactive features.
- **Browser Local Storage** – saving demonstration data in the current browser.

No backend or external database is required to run the current prototype.

## Getting Started

### Requirements
- A modern web browser.
- Visual Studio Code (recommended).
- Live Server extension for VS Code (recommended).

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/ajiambo-belinda/talentpath
   ```

2. Open the project folder in Visual Studio Code.

3. Open `index.html`.

4. Run the project using Live Server, or open `index.html` directly in a modern browser.

5. Explore the landing page and enter the demonstration workspace.

## Project Structure

```text
TalentPath/
│
├── index.html
├── README.md
│
├── css/
│   └── style.css
│
├── js/
│   └── app.js
│
└── assets/
    └── images/
```

## Important Prototype Limitations

TalentPath is a demonstration prototype, not a fully deployed production service.

- User roles and workspaces are simulated; there is no real authentication.
- Data is stored locally in the browser and is not synchronised across devices.
- Practice assessments demonstrate skills but do not provide independent professional certification.
- Evidence review statuses are simulated and do not constitute official qualification verification.
- The platform does not directly verify credentials with institutions.
- Bridging support requests do not guarantee funding, training, or assistance.
- Legal and work-readiness information is provided for guidance and is not legal or immigration advice.
- Employment opportunities and candidate interactions are demonstrations, not guaranteed placements.
- Dashboard indicators represent prototype activity, not measured real-world social impact.

## Future Improvements

Potential future development includes:

- Secure backend and database integration.
- User registration, authentication, and role-based access.
- Secure document storage and evidence management.
- Partnerships with qualification recognition bodies and training institutions.
- Real employer and verifier accounts.
- Expanded skills assessments and independent verification workflows.
- Multilingual accessibility and improved support for users with limited internet access.
- Real programme monitoring and impact reporting.

## Project Vision

TalentPath aims to help skilled refugees make their abilities visible, navigate professional recognition pathways, and connect with opportunities where their skills can contribute to economic and social development.

**Skills should not be lost because opportunities to document them are limited.**

---

**Project:** TalentPath  
**Focus:** Refugee skills recognition, validation pathways, and inclusive employment  
**Initial Country Scope:** Kenya  
**Development:** HTML, CSS, and Vanilla JavaScript


---

## 🤖 TalentPath AI Assistant

TalentPath includes an AI-powered assistant designed to help skilled refugees and displaced professionals navigate their career and employment journeys in Kenya.

### What it does

The AI assistant helps users:

- Understand how to document their skills and work experience.
- Explore general qualification recognition pathways.
- Learn how to prepare for employment opportunities.
- Understand alternative evidence when academic certificates are unavailable.
- Find guidance on bridging programmes and professional development.
- Receive simple, practical answers to career-related questions.

### Technology

- **AI Provider:** GroqCloud
- **AI Model:** Qwen 3.8 27B
- **Backend:** Vercel Serverless Functions
- **Frontend:** HTML, CSS and Vanilla JavaScript
- **API Communication:** Groq Chat Completions API
- **Secret Management:** Vercel Environment Variables

### Security

The Groq API key is stored as a server-side environment variable:

`GROQ_API_KEY`

The key is never included in the public frontend JavaScript or committed to GitHub.

The frontend communicates with the `/api/chat` endpoint, which securely sends requests to the AI provider.

### Important limitations

- AI responses are informational and may occasionally be inaccurate.
- The assistant does not provide official legal or immigration advice.
- It does not officially verify academic qualifications or documents.
- It does not guarantee employment or credential recognition.
- Users should consult relevant official authorities and qualified support organisations for important decisions.
- AI availability depends on the provider's service availability and usage limits.
