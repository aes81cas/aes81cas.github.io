# CAS Website — Requirements Analysis & Product Proposal

**School:** International Astana English School №81 (IAES №81)  
**Prepared for:** Miss Aigerym, CAS Coordinator; school leadership  
**Prepared by:** Student web project team  
**Date:** 14 December 2026  
**Version:** 0.1 — Draft for review  
**Status:** No development started. This is a decision and approval document.

> **Source note — read this first**
>
> I have read both supplied files in full:
>
> 1. `Handbook AES 2025-2026.pdf` — 30-page school CAS handbook (cited below as **AES**, with printed page numbers).
> 2. `CAS_Student_Handbook_2026-2027.docx` — school CAS student handbook (cited below as **CSH**, with section numbers because the DOCX has no stable page numbers).
>
> These are school handbooks, not the two external books described in the brief. Miss Aigerym's original instructions/messages, the two books, branding assets, the SANA URL, and the school's photo-consent policy were not included in the files I received.
>
> To avoid inventing requirements, this proposal separates:
>
> - **Confirmed** — stated in the provided handbooks or official IB sources.
> - **Recommended** — my professional proposal, not yet a school requirement.
> - **To confirm** — needs Miss Aigerym or school approval.
>
> **Book page references:** I have not cited page numbers for the two books because those files were not provided. Fabricating them would be worse than leaving them out. If the two provided handbooks are the "two books" you meant, the mapping in Section 4 is complete for those sources. If they are different books, please send them and I will add page-level citations before development.

---

## Contents

- Executive summary
- Top findings at a glance
- 1. Materials, scope and method
- 2. Phase 1 — Requirements analysis
- 3. Phase 2 — Product proposal
- 4. Phase 3 — Content mapping
- 5. Phase 4 — Development roadmap
- 6. Phase 5 — Final deliverable and approval
- 7. Risks and mitigations
- 8. Questions requiring teacher clarification
- 9. Recommended next steps
- Appendices A–D

---

## Executive summary

The school does **not** need another CAS portfolio system. It already has one: **SANA** is named as the official platform in the 2026–27 handbook (CSH §9.1), while the older 2025–26 handbook still refers to Microsoft Teams/Class OneNote (AES p. 2). Building a second portfolio would duplicate work, create privacy risks, and confuse students about where their official evidence lives.

What students actually lack is a **simple, student-friendly guide** that answers four questions quickly:

1. *What do I need to do, and by when?*
2. *What kind of experience or project should I choose?*
3. *How do I reflect and collect evidence well?*
4. *Where do I record it, and what happens at my interviews?*

I therefore recommend a lean **CAS guidance and planning website** that sits beside SANA, not on top of it. It should be mobile-first, plain-language, and built around student tasks rather than handbook chapters. Its most important design feature is a consistent label that separates **IB requirements**, **school procedures**, and **good practice**, because the provided documents mix all three.

The recommended MVP is **7 core pages plus 1 optional gallery page**, with a filterable experience/project idea bank, a reflection prompt tool, downloadable planning templates, a deadline-aware calendar, interview preparation, an FAQ/glossary, and a prominent "Open SANA" link. It should not include student accounts, online submissions, grades, hours tracking, leaderboards, a public portfolio, or an AI adviser.

Technically, a **static website** is the best fit: fast, secure, free to host, easy to version, and sufficient for the content. **Google Sites** is the fallback if the school requires it; the 2026–27 handbook itself notes that Google Sites can host a living version, which must be confirmed with Miss Aigerym. React/Next.js would be over-engineering for this scope.

**Estimated effort:** 40–60 hours for the MVP over 3–4 weeks part-time, after the blocking questions are answered. Phase 2 enhancements: 30–50 hours.

**Decision requested from the school:**

- Approve the product direction: a guidance hub that complements SANA.
- Answer the **9 blocking questions** in Section 8.
- Approve the MVP sitemap and feature set.
- Provide the missing teacher brief, books (if different from the handbooks), branding assets, and consent policy.

**The critical risk is not technical. It is building the wrong product because Miss Aigerym's original brief and the two books are still missing.** The second critical risk is publishing outdated or conflicting CAS instructions, especially about SANA versus Teams/OneNote.

---

## Top findings at a glance

1. **The website should complement SANA, not replace it.** SANA is the official portfolio platform in the current handbook; a second portfolio would be duplicative and risky.
2. **The two handbooks conflict on the portfolio platform.** The older PDF says Microsoft Teams/Class OneNote; the newer DOCX says SANA. This must be resolved before any content is published.
3. **There is no IB hours requirement.** Any hour tracker, "hours remaining" counter or leaderboard would be educationally wrong.
4. **The teacher's original brief and the two external books are missing.** The proposal is therefore provisional; it cannot claim to satisfy unseen instructions.
5. **Interview timing is inconsistent.** AES p. 23 puts two interviews in DP1; the p. 24 timetable puts the second in DP2. Students need one confirmed version.
6. **The CAS project deadline is ambiguous.** AES p. 23 implies completion by the interim interview; CSH §14 reviews the project later in DP2.
7. **The 2026–27 calendar is partly in the past** as of December 2026. The site needs a date-aware "upcoming" view and a named content owner.
8. **Privacy and consent are unresolved.** A public gallery of student names, photos or reflections cannot launch without a documented policy.
9. **Language and hosting are blocking decisions.** English-only vs English/Russian/Kazakh, and Google Sites vs a custom static site, change the scope and cost.
10. **Most handbook material should be consolidated, not turned into pages.** Seven task-based pages plus one Phase 2 gallery page are enough; the value is in clear labelling, examples and tools, not volume.

---

## 1. Materials, scope and method

### 1.1 Material inventory

| Source | Type | Length | What it contains | Use in this proposal |
|---|---|---:|---|---|
| AES Handbook 2025–2026 | PDF | 30 pp. | CAS definitions, aims, learning outcomes, stages, project, service, reflection, interviews, timetable, glossary, 50 project ideas | Primary requirements source |
| CAS Student Handbook 2026–2027 | DOCX | 19 sections | Updated guidance, SANA portfolio, school calendar, deadlines, DP2 plan, safety/ethics, CAS Gallery, completion checklist | Primary current source |
| Official IB CAS page (ibo.org, updated February 2026) | Web page | — | Current public description: three strands, seven learning outcomes, CAS project, not formally assessed | Verification only |
| IB CAS guide (2015, for students graduating 2017 and after) | Official guide | — | 18-month requirement, five stages, project ≥1 month, three interviews, portfolio | Verification only |
| Two external books | Not received | — | Unknown | **Missing** |
| Miss Aigerym's messages/instructions | Not received | — | Unknown | **Missing** |
| SANA URL/access details | Not received | — | Unknown | **Missing** |
| School logo, colours, fonts, photo policy | Not received | — | Unknown | **Missing** |

### 1.2 Method

1. Read both handbooks in full and extracted every explicit requirement.
2. Cross-checked official IB requirements against the IB CAS page and guide.
3. Classified each requirement as **IB**, **school-specific**, or **both**.
4. Identified conflicts, gaps and unclear instructions.
5. Mapped relevant content to a proposed website structure.
6. Prioritised features by educational value, teacher requirements, and complexity.
7. Kept the proposal deliberately smaller than the handbooks.

### 1.3 Limitations

- No analysis of the two external books is possible until they are supplied.
- No page-level citations for those books are possible.
- The brief refers to Miss Aigerym's instructions but they were not attached; the proposal therefore cannot claim to cover every instruction from her.
- The 2026–27 calendar is already partly in the past as of December 2026; the site needs a decision about whether it serves the current cohort, the next cohort, or both.
- The school's branding and consent rules are unknown.
- SANA's technical capabilities and URL are unknown; no integration is assumed.

---

## 2. Phase 1 — Requirements analysis

### 2.1 Purpose and expected outcomes

The website's purpose, inferred from the materials, is to **help DP students understand, plan, evidence and complete CAS** by turning two long handbooks into a clear, reliable, student-friendly guide.

| Expected outcome | Why it matters | Evidence / confidence |
|---|---|---|
| Students can explain the CAS requirements in plain language | Reduces confusion and last-minute panic | Confirmed by AES pp. 7–8, 23; CSH §2, §11 |
| Students choose meaningful experiences and a project | CAS quality depends on purpose, interest and authentic need | Confirmed by AES pp. 15, 18–19; CSH §4, §6 |
| Students reflect more deeply and connect evidence to learning outcomes | Reflection is central; evidence must demonstrate all seven LOs | Confirmed by AES pp. 20–22; CSH §7–8 |
| Students know what to upload to SANA, and when | The portfolio is the official record; school deadlines are specific | Confirmed by CSH §9, §13 |
| Students arrive at the three interviews prepared | Interviews are formal, documented milestones | Confirmed by AES p. 23; CSH §11 |
| The coordinator has one consistent source and fewer repetitive questions | Teacher time is limited; conflicting documents cause errors | **Inferred / recommended** |
| The school can celebrate impact safely | The CAS Gallery is a school priority | Confirmed by CSH §17; public sharing still needs consent |
| The site does **not** replace SANA, assess students, or track hours | Avoid duplication, privacy risk and false completion claims | **Recommended**; consistent with IB rules |

### 2.2 Explicit requirements confirmed in the materials

| ID | Requirement | Source | Type | Website implication |
|---|---|---|---|---|
| R1 | CAS is a core DP component; successful completion is required for the IB Diploma; it is not formally graded | AES pp. 7–8; CSH §2.1–2.2; IB | IB | Explain "required but not graded" clearly; never imply the site awards completion |
| R2 | CAS has three strands: Creativity, Activity, Service, with defined meanings | AES pp. 7–9; CSH §3; IB | IB | Strand section with definitions, examples and questions |
| R3 | CAS runs regularly, ideally weekly, for at least 18 months, with reasonable balance across strands | AES p. 8; CSH §2.3; IB | IB | At-a-glance timeline; no hour counter |
| R4 | There is no universal IB requirement to complete a set number of CAS hours | CSH §2.3; IB | IB | Explicit myth-busting; never show "hours remaining" |
| R5 | Students must demonstrate all seven CAS learning outcomes | AES pp. 12–13; CSH §7; IB | IB | LO cards with student-friendly explanations and reflection prompts |
| R6 | The five CAS stages are investigation, preparation, action, reflection and demonstration | AES pp. 16–17; CSH §5; IB | IB | Stage guide and project planner |
| R7 | Every student must be involved in at least one collaborative CAS project lasting at least one month | AES p. 18; CSH §6; IB | IB | Project page, examples, planner, individual-contribution guidance |
| R8 | A CAS experience must fit one or more strands, be based on personal interest/growth, develop the IB learner profile, and not be part of DP course requirements | AES p. 15; CSH §4 | IB | "Is it CAS?" checklist |
| R9 | Reflection is central; the portfolio contains evidence of engagement and achievement of the LOs | AES pp. 8, 20–22; CSH §8–9; IB | IB | Reflection guide, prompts, evidence guidance, SANA link |
| R10 | There are three formal documented CAS interviews | AES p. 23; CSH §11; IB | IB | Interview page with purpose, preparation and questions |
| R11 | Service must respond to an authentic need, be collaborative and reciprocal, be unpaid/voluntary, respect dignity and rights, and follow approval/safety procedures | AES p. 19; CSH §3.3, §16 | IB + school | Service ethics section, approval checklist, consent/privacy guidance |
| R12 | SANA is the official school platform for the CAS portfolio | CSH §9.1 | School | Prominent SANA link; clear "official record" disclaimer; do not duplicate |
| R13 | The older handbook says the portfolio is maintained in Microsoft Teams/Class OneNote | AES p. 2 | School (older) | **Do not publish until confirmed**; flag conflict |
| R14 | The school publishes a CAS calendar with events, strands, evidence expectations and deadlines | CSH §12 | School | Calendar page with dynamic "upcoming" view |
| R15 | Internal expectations include clarifying a plan about 7 days before an event and uploading evidence/reflection within 3 days after (e.g., 2–5 relevant photographs where suitable); monthly portfolio review | CSH §13 | School | Checklists and deadline cues; label as school-specific |
| R16 | DP2 has a structured completion and monitoring plan | CSH §14 | School | DP2 pathway section; timeline |
| R17 | The CAS Gallery uses a short presentation of about 3 minutes and 4–5 slides | CSH §17 | School | Gallery guidance page (Phase 2) |
| R18 | A completion checklist covers engagement, learning, portfolio, interviews and final reflection | CSH §18 | School + IB | Printable checklist; label as a planning aid, not an official record |
| R19 | Safety, ethics, consent, privacy and school approval are required for activities, especially service, external partnerships and activities involving vulnerable groups | CSH §16; AES p. 19 | IB + school | Safety and permissions page; gallery consent rules |
| R20 | The school's CAS values are companionship, integrity and respect | AES p. 7 | School | Use in tone and an optional short "about" block |
| R21 | Coordinator contact and office hours are published | AES p. 2 | School | Contact section; confirm current details |
| R22 | CAS should be experiential, student-led, personal and enjoyable | AES pp. 7, 11, 14; CSH §1 | IB + school | Student voice, examples, encouraging tone; not a rulebook |

### 2.3 Implicit expectations

These are not written as requirements, but they follow from the audience and context:

- **Plain language and visual explanation.** Students will not read a 30-page PDF before a CAS lesson. The site must answer common questions in seconds.
- **Mobile-first.** Students will use phones between classes; long tables and tiny text will fail.
- **One source of truth.** The two handbooks contain conflicting details; the website must not add a third version.
- **Support for two different year groups.** DP1 needs orientation and early experiences; DP2 needs an audit, gap analysis and final reflection.
- **Low maintenance.** The coordinator is busy; content must be easy to update, with a named owner.
- **Privacy by design.** Student names, photos, reflections and evidence are sensitive, especially if the site is public.
- **Credible, school-appropriate design.** The site represents the school to students, parents and partners; it should look intentional, not like a template dump.
- **Usable in lessons and assemblies.** Teachers may project it; pages should be scannable and printable.
- **Accessible and inclusive.** Students have different devices, abilities, languages and internet access.
- **No added workload.** If the site creates more work for the coordinator or duplicates SANA, it will fail.
- **A living resource.** The 2026–27 handbook itself notes that Google Sites can host a living version; the website should be maintainable, not a one-off PDF export.
- **Possible language needs.** The school community may need English, Russian and/or Kazakh; this must be confirmed before design, because it doubles content work.

### 2.4 Official IB requirements vs school-specific requirements

The distinction matters because school rules can be stricter or more specific than IB rules, but they cannot waive IB requirements. The website must label them clearly.

| Area | Official IB requirement (verify with current guide) | School-specific rule/procedure | Website treatment |
|---|---|---|---|
| Duration and rhythm | CAS begins with the DP and continues regularly for at least 18 months, ideally weekly | School repeats the 18-month expectation and adds monitoring | Show "18 months" prominently; label school checks separately |
| Strands | Creativity, Activity, Service definitions; reasonable balance | School examples, local events and pathways | Show IB definitions + school examples |
| Learning outcomes | Seven LOs; evidence required for all by completion | School adds reflection questions, portfolio fields and monitoring | Show LOs with school prompts |
| CAS project | At least one collaborative project, ≥1 month, any strand combination, using the five stages | School project form, Project Week, deadlines, DP2 review | Show IB requirements + school milestones; flag conflicting timing |
| Stages | Five stages: investigation, preparation, action, reflection, demonstration | School maps stages to SANA; notes that short experiences need not be treated as five formal stages | Show the stages with the school nuance |
| Reflection | Central to CAS; varied forms; not formally graded | School's three levels, prompts, formats and "is/is not" table | Show school guidance, clearly aligned to IB purpose |
| Portfolio | Required collection of evidence and reflections; not formally assessed | SANA is the official platform; school structure and update rhythm | Explain SANA; link out; do not duplicate |
| Interviews | Three formal documented interviews | School timing, mentor records, interview questions | Show preparation; flag timing conflict |
| Assessment/completion | Not formally graded; completion required for the diploma; coordinator confirms achievement of LOs | School monitoring, interviews, final checks | Explain "not graded but required"; never promise completion |
| Hours | No universal hour requirement | School explicitly says no hours requirement | Say it plainly; no hour tracker |
| Calendar/deadlines | IB does not prescribe school dates | 2026–27 calendar, internal deadlines, DP2 plan | Label as "School calendar"; show "last updated" |
| CAS Gallery | Not an IB requirement | School CAS Gallery format and expectations | Label as school event; consent required |
| Safety/ethics | Service ethics, respect, authenticity, risk awareness | School safeguarding, risk assessment, parental consent, external partnership approval | Combine IB ethics + school procedures |
| Platform | Not prescribed | SANA (current handbook) vs Teams/OneNote (older handbook) | **Blocking:** confirm before publishing |
| Terminology | Coordinator, adviser, supervisor | "Mentor" used in AES p. 23; "CAS Adviser" elsewhere | Define roles and use one consistent term |

**Official IB sources used for verification:** the IB CAS page (updated February 2026) and the IB CAS guide (2015, for students graduating 2017 and after). The school documents themselves say to confirm current requirements before distribution (CSH, Reference and Implementation Note). The website should display a "Last reviewed" date and name the coordinator as the authority.

### 2.5 Key concepts, examples and guidelines to include

These are the educational building blocks worth including. They do not each need a separate page.

- **What CAS is and is not.** Definition, purpose, experiential learning, the "What is NOT CAS?" questions (AES p. 10), and the distinction between participation and genuine learning.
- **The three strands.** Definitions, examples and questions to consider (AES pp. 7–9; CSH §3).
- **The seven learning outcomes.** Student-friendly descriptors and reflection questions (AES pp. 12–13; CSH §7).
- **The IB learner profile and mission.** Optional short context on how CAS develops learner-profile attributes; link to the official IB page rather than reproducing long text (AES p. 14; IB).
- **The five stages.** Guiding questions and a concrete example such as the English Buddy Club (CSH §5) or the Charity Book Drive (CSH §10).
- **CAS experiences.** Criteria, single vs ongoing, student-initiated options, and the "meaningful experience" checklist (AES p. 15; CSH §4).
- **The CAS project.** Collaboration, ≥1 month, sequential experiences, individual contribution, project structure and examples (AES p. 18; CSH §6).
- **Service ethics.** Authentic need, reciprocity, unpaid/voluntary exchange, respect, partnership, risk and approval (AES p. 19; CSH §3.3, §16).
- **Reflection.** Four elements, three levels, before/during/after prompts, formats, and what reflection is not (AES pp. 20–22; CSH §8).
- **Evidence.** What counts, what does not, and how to connect evidence to LOs (CSH §9.3).
- **Portfolio and SANA.** What the portfolio is, what to include, suggested structure, update rhythm and the stages-to-SANA mapping (CSH §9–10).
- **Interviews.** The three interviews, their purposes, preparation and typical questions (AES p. 23; CSH §11).
- **Calendar and deadlines.** School events, strands, evidence expectations, internal deadlines and DP2 plan (CSH §12–14).
- **Safety, ethics and consent.** Permission, risk, inclusion, privacy, photo consent and ethical participation (CSH §16).
- **The CAS Gallery.** Presentation format and what makes a strong story (CSH §17).
- **Glossary.** CAS adviser, supervisor, coordinator, collaborative, community, global, experience, interview, learning outcomes, reflection (AES pp. 26–27).
- **Examples and project ideas.** Use a curated, attributed set; do not reproduce the full 50-item list from AES pp. 28–30 without checking copyright and context.

### 2.6 Conflicts, gaps and ambiguities

| ID | Issue | Evidence | Why it matters | Severity | Proposed resolution |
|---|---|---|---|---|---|
| C1 | **Portfolio platform conflict:** SANA vs Microsoft Teams/Class OneNote | CSH §9.1 says SANA is official; AES p. 2 says Teams/Class OneNote | Students could upload to the wrong place; the website could publish obsolete instructions | **Blocking** | Confirm current platform; use the 2026–27 handbook as primary; remove or archive Teams references |
| C2 | **Interview timing conflict:** two interviews in DP1 + one in DP2 (AES p. 23) vs one in DP1 + two in DP2 (AES p. 24) | AES p. 23 vs p. 24; CSH §11 describes three interviews without fixed dates | Students may miss an interview or prepare for the wrong milestone | High | Confirm with coordinator; publish only confirmed dates; label "typical timing" if uncertain |
| C3 | **CAS project completion milestone:** AES p. 23 says students will have completed the project by Interview 2; CSH §14 has project review in DP2 | AES p. 23; CSH §14 | Affects DP1 planning and calendar messages | High | Confirm expected milestone by cohort; use "recommended" language until confirmed |
| C4 | **Project Week vs CAS Gallery:** "Project Week CAS AES" in March (AES p. 24) vs CAS Gallery in May (CSH §17) | AES p. 24; CSH §12, §17 | Unclear whether two events, one renamed event, or a sequence | Medium | Clarify; show both only if distinct; do not merge names |
| C5 | **Terminology:** "Mentor" vs "CAS Adviser" vs "CAS Coordinator"; "CAS AES" vs "CAS Gallery" | AES p. 23 vs glossary; CSH §11, §17 | Students do not know who to ask or which event to prepare for | Medium | Define roles on the site; use one term per role; explain aliases |
| C6 | **School name variants:** "Astana English School", "International Astana English School №81", "International No.81 Astana English School" | AES cover/header; CSH cover; user brief | Branding and credibility; the site needs one canonical name | Low–Medium | Confirm official name/logo; use it consistently |
| C7 | **Audience and access:** public website, internal student guide, or login-only? | Not specified | Determines privacy, content, hosting, consent and design | **Blocking** | Confirm audience; default to public informational content with no student personal data |
| C8 | **Language(s):** English only, or English + Russian/Kazakh? | Documents are English; school is in Kazakhstan; calendar uses Kazakh event names | Content and translation workload; inclusion | **Blocking** | Confirm; if bilingual, plan from the start; do not rely on machine translation for official rules |
| C9 | **Missing teacher brief and books:** the brief refers to Miss Aigerym's messages and two books, but they were not supplied | User message; attachments | The site could miss required content or assessment criteria | **Blocking** | Provide the messages/books; otherwise proceed only with a provisional scope |
| C10 | **Calendar currentness:** 2026–27 dates are partly past; no update owner is named | CSH §12; current date December 2026 | The site could launch with stale deadlines | High | Decide current vs next cohort; show upcoming only; name an owner; review termly |
| C11 | **Copyright:** AES pp. 28–30 reproduces a Lanterna Education blog list of 50 ideas; the two books may be copyrighted | AES p. 28 note; user brief | Copying long passages or the full list may breach copyright/attribution norms | Medium | Summarise, attribute, link to the source, or write original examples; do not reproduce the full list |
| C12 | **IB guide version:** documents cite the 2017 guide; the IB page was updated in 2026 | AES p. 7; CSH Reference Note; IB page | Requirements could change or be misinterpreted | Low–Medium | Coordinator verifies current guide; add "last reviewed" date; link to official IB page |
| C13 | **Consent/privacy for stories and photos:** the CAS Gallery implies public sharing; no policy is supplied | CSH §17; user brief | Safeguarding and data-protection risk if names/photos are published | **Blocking if public** | Confirm consent process; publish only approved, minimal personal data; no evidence uploads |
| C14 | **Google Sites hint:** the 2026–27 handbook says Google Sites can host the living version | CSH "How to use this handbook" | May indicate the school's preferred platform or IT constraint | High | Confirm hosting requirements before choosing a stack |
| C15 | **Maintenance ownership:** no named content owner or update workflow | Not specified | A stale CAS site is worse than no site | High | Name a content owner and backup; use a simple update workflow |

### 2.7 What the website should **not** do

This is as important as the feature list.

| Not recommended | Why |
|---|---|
| **Replace SANA or build a second portfolio** | SANA is the official record (CSH §9.1). Duplication creates conflicting evidence and privacy risk. |
| **Track hours or show "hours remaining"** | There is no universal IB hours requirement (CSH §2.3). An hour counter would teach the wrong idea. |
| **Rank students or create leaderboards** | CAS is personal and developmental; school monitoring is explicitly "not a competition" (CSH §11.3). |
| **Award completion badges or grades** | CAS is not formally graded; the coordinator confirms completion. The website cannot certify completion. |
| **Publish student reflections, evidence or full profiles publicly** | Safeguarding, consent and data-protection risk. Curated stories need explicit approval. |
| **Add social/chat features** | Moderation burden, no educational need, safeguarding risk. |
| **Use an AI chatbot as the CAS authority** | It can sound confident while being wrong; risks academic integrity, privacy and inconsistent advice. A curated FAQ is safer. |
| **Duplicate every handbook section as a page** | Students need task-based guidance, not a second PDF. Combine and prioritise. |
| **Publish the full 50-idea list verbatim** | Copyright/attribution risk; many ideas need local context and approval. Curate and attribute. |
| **Require student accounts or login** | Unnecessary for a guidance site; increases security and maintenance burden; official data belongs in SANA. |
| **Integrate with SANA without approval/API** | High complexity, security risk and vendor dependency. Link out first. |
| **Launch in multiple languages before confirming need** | Doubles content and maintenance; can delay the MVP. Confirm first. |

### 2.8 Scope priorities (MoSCoW)

| Priority | Scope |
|---|---|
| **Must (MVP)** | Home; CAS Essentials; Experiences & Projects; Reflection & Evidence; Portfolio & SANA; Calendar & Interviews; Help & Resources; mobile/responsive; accessibility basics; IB/school/tip labels; SANA link; contact |
| **Should (MVP if time)** | Filterable idea bank; downloadable project planner; interview checklist; "next deadline" module; print styles; DP1/DP2 pathways |
| **Could (Phase 2)** | Stories/Gallery with consent; search; interactive local checklist; analytics; language toggle; parent page; CMS/Google Sheets workflow |
| **Won't (MVP)** | Student accounts; online submissions; grades; hour tracking; leaderboards; public profiles; SANA integration; AI adviser; chat; e-commerce |

---

## 3. Phase 2 — Product proposal

### 3.1 Purpose and target audience

**Purpose:** A student-friendly CAS guide that helps students understand requirements, choose meaningful experiences, plan a project, reflect well, prepare evidence, and meet school deadlines — while directing all official records to SANA.

**Primary audience**

- **DP1 students (Grade 11):** new to CAS; need orientation, first experience ideas, stage guidance, first interview preparation.
- **DP2 students (Grade 12):** need an audit, strand/LO gaps, project completion, final reflection, interview 3 preparation.
- **CAS Coordinator and advisers:** need one consistent source to share; not a new admin system.

**Secondary audience**

- **Parents:** understand what CAS is and how to support their child, without seeing private student data.
- **Community partners:** understand service expectations, consent and contact.
- **School leadership:** see programme consistency and impact.

**Explicit non-audience:** the site is not an assessment system, a portfolio, or a public archive of student evidence.

**Alternatives considered**

| Alternative | Why it falls short | Verdict |
|---|---|---|
| Keep only the two PDF/DOCX handbooks | Authoritative but long, hard to navigate on a phone, not interactive, quickly outdated | Keep as downloads, not the primary experience |
| Build a new CAS portfolio or tracker | Duplicates SANA, creates privacy/security risk, adds coordinator workload, confuses the official record | **Reject** |
| Build a public showcase only | Celebrates impact but does not help students understand, plan or reflect | Partial; suitable as a Phase 2 addition |
| Build a full CAS app with accounts and submissions | Over-engineered for the need; duplicates SANA; high maintenance and safeguarding burden | **Reject for now** |
| Build a guidance hub that links to SANA | Focused, feasible, mobile-friendly, privacy-safe, complements the official system | **Recommended** |

### 3.2 Product principles

1. **Guide, not gatekeeper.** The site explains and prepares; SANA and the coordinator decide completion.
2. **One clear next action per page.** Students should always know what to do next.
3. **Task-based, not chapter-based.** Organise around "understand, choose, plan, reflect, prepare, show" rather than handbook sections.
4. **Label the source of every rule.** "IB requirement", "School procedure", "Good practice", "Myth-busting".
5. **Privacy by design.** No accounts, no submissions, no public evidence, minimal personal data.
6. **Plain language.** Short sentences, defined jargon, examples, no policy-speak.
7. **Mobile-first.** The phone is the likely first device.
8. **Low maintenance.** Content lives in simple files or a simple editor; one owner; clear update rhythm.
9. **Accessible by default.** WCAG 2.2 AA target, keyboard, contrast, captions, reduced motion.
10. **Student voice.** Use real, consented examples and quotes; avoid adult-sounding lectures.

### 3.3 Recommended sitemap

```
Home
├── Start Here (module on Home, filtered by DP1 / DP2)
├── CAS Essentials
│   ├── What CAS is / is not
│   ├── The three strands (summary)
│   ├── The seven learning outcomes
│   ├── Completion requirements
│   ├── Roles and responsibilities
│   └── Myths and FAQs
├── Experiences & Projects
│   ├── Three strands in depth
│   ├── Experience idea bank (filterable)
│   ├── Five CAS stages
│   ├── CAS project requirements and examples
│   ├── Service ethics and approval
│   └── Project planner download
├── Reflection & Evidence
│   ├── Why reflection matters
│   ├── Three levels of reflection
│   ├── Prompts before / during / after
│   ├── Formats and examples
│   ├── Evidence and LO connections
│   └── Privacy and consent
├── Portfolio & SANA
│   ├── What SANA is (official record)
│   ├── What to include
│   ├── Suggested structure
│   ├── Update rhythm and checklists
│   └── Stages → SANA mapping
├── Calendar & Interviews
│   ├── Upcoming dates and deadlines
│   ├── School CAS calendar 2026–27
│   ├── DP2 completion plan
│   ├── Interview 1, 2, 3
│   └── Interview preparation
├── Stories & Gallery (Phase 2)
│   ├── Curated student stories
│   ├── CAS Gallery guidance
│   └── Consent and privacy notice
└── Help & Resources
    ├── FAQ
    ├── Glossary
    ├── Downloads (handbooks, templates)
    ├── Contact the CAS office
    └── Credits / last reviewed
```

**MVP navigation:** Home · CAS Essentials · Experiences & Projects · Reflection & Evidence · Portfolio & SANA · Calendar & Interviews · Help. Stories & Gallery is Phase 2.

**Flexibility note:** if the CAS Gallery is a required event for the current cohort, the Stories & Gallery page can be pulled into the MVP, and Help & Resources can be reduced to an FAQ/contact section. The rest of the scope stays the same; do not add both without extending the timeline.

### 3.4 Page-by-page content plan

| Page | Core question | Must-have content | Tools / interactions | Primary CTA | Priority |
|---|---|---|---|---|---|
| **Home** | "What do I need today?" | One-sentence CAS definition; 18 months / 3 strands / 7 LOs / 1 project at a glance; "Start here" for DP1/DP2; next deadline; featured idea; SANA link; coordinator contact | Quick tiles; next-deadline module; DP1/DP2 toggle | Open SANA / Start here | P0 |
| **CAS Essentials** | "What is CAS and what must I do?" | What CAS is/is not; three strand summaries; seven LOs with student-friendly prompts; completion requirements; roles; myths (no hours, not graded); completion checklist | Accordions; LO cards; checklists | Explore experiences | P0 |
| **Experiences & Projects** | "What should I do, and how do I plan it?" | Strand definitions + examples; experience criteria; idea bank; five stages; project requirements/structure/examples; service ethics (including local vs international considerations); individual contribution; planner | Filterable idea bank; stage stepper; planner download | Plan a project | P0 |
| **Reflection & Evidence** | "How do I reflect well and prove it?" | Why reflection; four elements; three levels; before/during/after prompts; formats; strong vs weak examples; evidence types; LO connection; privacy | Prompt selector; copy/print; example toggle | Write a reflection | P0 |
| **Portfolio & SANA** | "Where does my official work go?" | SANA explained; official-record disclaimer; what to include; suggested structure (use the actual SANA fields); update rhythm (before, during, within 3 days, monthly, before interviews); stages → SANA; evidence guidance; clarify that the five stages do not need to be five separate SANA entries | Checklist; link to SANA; printable summary | Open SANA | P0 |
| **Calendar & Interviews** | "What is coming, and how do I prepare?" | Upcoming deadlines; 2026–27 calendar with strands/evidence; pathways as suggestions, not requirements; DP2 plan; three interviews; purpose; preparation; questions; what to bring | Date-aware "next up"; filters; interview checklist | Prepare for interview | P0 |
| **Stories & Gallery** | "What does good CAS look like?" | Curated, consented stories; project examples; CAS Gallery format (3 min, 4–5 slides); what makes a strong presentation; consent notice | Story cards; filters (Phase 2) | Share your story (via coordinator) | P1 |
| **Help & Resources** | "I'm stuck. Who can help?" | FAQ; glossary; downloads (handbooks, planner, reflection prompts); contact; office hours; official IB link; last reviewed; credits | Search (Phase 2); accordion FAQ; download cards | Contact the CAS office | P0 |

**Content notes for the three most important pages**

- **CAS Essentials:** The single most important page. It should answer the questions students actually ask: *How long? How many hours? What counts? Do I have to do all three strands? What is the project? How am I graded?* Each answer should carry a label (IB / School / Tip) and a link to the deeper page. Do not reproduce the full handbook.
- **Experiences & Projects:** The idea bank is the main reason students will return. Each idea should include: strand(s), one-off vs ongoing, individual vs group, what you might learn, a realistic local example, and a "check before you start" note. Avoid rating ideas as "easy/hard"; use "commitment" and "setting" instead.
- **Calendar & Interviews:** The calendar must be date-aware. Past events should collapse or move to an archive; the next deadline should be visible. Interview preparation should include what to bring, typical questions, and the difference between the three interviews. Do not publish unresolved dates; mark them "to be confirmed".

### 3.5 Feature specification and prioritisation

| # | Feature | Purpose / educational value | Complexity | Priority | Phase |
|---|---|---|---|---|---|
| F1 | Responsive content pages | Core guidance for all users | Low | P0 | MVP |
| F2 | "CAS at a glance" dashboard | Answers the most common questions immediately | Low | P0 | MVP |
| F3 | Source labels (IB / School / Tip / Myth) | Prevents students treating advice as official rules | Low (content discipline) | P0 | MVP |
| F4 | Start-here pathways for DP1 / DP2 | Gives each year group a relevant route | Low | P0 | MVP |
| F5 | Date-aware "next deadline" module | Keeps the site useful after launch | Medium | P0 | MVP |
| F6 | Calendar with month/strand filters | Helps students plan around school events | Medium | P0 | MVP |
| F7 | Filterable experience/project idea bank | Supports choice and student initiative | Medium | P0 | MVP |
| F8 | Downloadable project planner | Turns guidance into action without a login | Low | P0 | MVP |
| F9 | Reflection prompt selector | Improves reflection quality; no data storage | Medium | P0 | MVP |
| F10 | Prominent SANA link + disclaimer | Protects the official record and reduces confusion | Low | P0 | MVP |
| F11 | Interview preparation checklist | Reduces interview anxiety and missed evidence | Low | P0 | MVP |
| F12 | FAQ + glossary | Defines jargon and answers repeated questions | Low | P0 | MVP |
| F13 | Downloads and official links | Consolidates handbooks, templates, IB and SANA | Low | P0 | MVP |
| F14 | Print-friendly checklists and templates | Useful in lessons and at home | Low | P0 | MVP |
| F15 | Curated Stories & Gallery | Celebrates impact and models good reflection | Medium–High (consent) | P1 | Phase 2 |
| F16 | Search | Helps when content grows | Medium | P1 | Phase 2 |
| F17 | Local-only planning checklist | Personal progress aid without accounts | Medium | P1 | Phase 2 |
| F18 | Simple CMS or Google Sheets workflow | Lets non-technical staff update calendar/ideas | Medium | P1 | Phase 2 |
| F19 | Language toggle (EN/RU/KZ) | Inclusion, if confirmed | High | P1/P2 | Only if required |
| F20 | SANA integration | Would duplicate/connect to the official system | High | P2 / avoid | Not recommended without API approval |
| F21 | AI reflection adviser | Could help prompts, but risks accuracy, privacy and integrity | High | P2 / avoid | Not recommended |
| F22 | Student accounts / submissions | Would duplicate SANA and create safeguarding risk | High | P2 / avoid | Do not build |
| F23 | Hours tracker / leaderboard | Contradicts the no-hours rule and the spirit of CAS | Low | **Do not build** | — |

**Complexity key:** Low = under a day; Medium = 1–3 days; High = 4+ days or external dependency.

**Priority key:** P0 = required for a useful, safe MVP; P1 = high-value Phase 2; P2 = only with explicit approval and a clear reason.

### 3.6 User journeys

**J1 — New DP1 student (September)**

Home → "I'm in DP1" → CAS Essentials (what/why/requirements) → Experiences & Projects (strand examples, idea bank) → choose one experience → Five stages + planner → Calendar (next deadline, interview 1) → Portfolio & SANA (what to upload) → save/print checklist.

**J2 — DP1 student preparing for the interim interview**

Calendar & Interviews → check interview window → Portfolio & SANA checklist → Reflection & Evidence prompts → identify evidence and LOs → print interview preparation sheet → open SANA → attend interview.

**J3 — DP2 student auditing completion (September–March)**

Home → "I'm in DP2" → completion checklist → Strands + LOs gap review → CAS project status → Reflection & Evidence → Calendar & Interviews (interview 3, deadlines) → final reflection prompts → SANA.

**J4 — Student with their own idea**

Experiences & Projects → experience criteria / "Is it CAS?" → idea bank (or own idea) → five stages → service ethics and approval (if service) → project planner → contact coordinator → record in SANA.

**J5 — Teacher or coordinator**

Home → Calendar & Interviews (current deadline) → copy link to share in a lesson → Stories & Gallery (consented examples) → Help & Resources (handbooks, contact). No admin login required.

**J6 — Parent or community partner (if public)**

Home → CAS Essentials (short overview) → Stories & Gallery (consented stories) → Help & Resources (contact). No student data or portfolio access.

### 3.7 Navigation and information architecture

- **Top navigation:** 7 items maximum in the MVP (Home, CAS Essentials, Experiences & Projects, Reflection & Evidence, Portfolio & SANA, Calendar & Interviews, Help). Stories is added in Phase 2.
- **Persistent SANA button:** visible in the header and at the end of portfolio-related pages, labelled "Open SANA (official portfolio)". External-link icon and a one-line disclaimer.
- **Start Here module:** two clear cards, "I'm in DP1" and "I'm in DP2", each with a short path and 3 links.
- **Breadcrumbs:** on every subpage; in-page anchor navigation for long pages (Essentials, Experiences & Projects, Calendar).
- **No dead ends:** each page ends with a "next step" card and a related-links block.
- **Search:** Phase 2, once there is enough content. For MVP, a good FAQ and clear labels are more valuable than a search box.
- **Mobile navigation:** collapsible menu, large tap targets, no hover-only information, sticky "SANA" shortcut if it does not crowd the screen.
- **Terminology:** one term per role on the site; define "CAS Coordinator", "CAS Adviser", "supervisor" and "mentor" once in the glossary. Use the school's preferred term after confirmation.

### 3.8 UI/UX direction

**Design concept: "A calm guide, not a rulebook."** The site should feel organised, warm and credible — closer to a well-designed student handbook than a corporate compliance portal. CAS is reflective and personal; the interface should reduce anxiety, not add to it.

**Visual identity**

- Use the official school logo, colours and typography once supplied. Do not invent a competing school brand.
- If branding is delayed, use a neutral palette: deep navy/ink for text, warm off-white background, and three accessible accent colours for Creativity (amber), Activity (teal) and Service (indigo). This is a temporary system, not a final brand decision.
- Avoid relying on colour alone: every strand badge includes a text label and icon.
- Use real photos of school activities only with consent and credits. Avoid generic stock photos of "smiling volunteers"; they undermine authenticity.
- Keep the IB logo and trademarks out of the site unless the school has permission and follows IB brand rules.

**Typography and layout**

- Body: highly readable sans-serif (e.g., Inter, Source Sans 3), 16–18px, line-height 1.5–1.7.
- Headings: one distinctive but simple typeface; maximum two families.
- Line length: 60–75 characters; short paragraphs; generous whitespace.
- Max content width: ~1180–1200px; reading columns narrower.
- Cards for choices, not for every paragraph. Use whitespace and headings to create hierarchy.

**Content components**

- **Source badge:** `IB requirement` / `School procedure` / `Good practice` / `Myth-busting`. This is the signature component and should be used consistently.
- **At-a-glance stat cards:** 18 months, 3 strands, 7 LOs, 1 project, 3 interviews. No hours.
- **Strand cards:** definition, examples, questions, "find an experience" link.
- **LO cards:** plain-language description, reflection prompt, example evidence.
- **Stage stepper:** investigation → preparation → action → reflection → demonstration, with guiding questions.
- **Deadline cards:** date, what it is, who it is for, evidence expected, status (upcoming/past/TBC).
- **Callouts:** "What this means for you", "Before you start", "Common mistake".
- **Checklists:** printable; clearly labelled "planning aid, not official record".
- **Accordion FAQ:** short answers with links to deeper pages.
- **Download cards:** file type, size, last updated.

**Tone of voice**

- Second person ("you"), active voice, short sentences.
- Define jargon the first time it appears.
- Be honest about uncertainty: "Check with the CAS office" is better than a confident wrong answer.
- Encourage without hype: "This is a starting point" rather than "This will guarantee success".
- Avoid acronyms without explanation (LO, DP, CAS, SANA, IPARD).

**Motion and interaction**

- Minimal animation; no autoplay; respect `prefers-reduced-motion`.
- Filters update instantly; no page reload.
- Forms (if any) have visible labels, clear errors and no data collection beyond contact.

### 3.9 Mobile and desktop responsiveness

- **Mobile-first breakpoints:** 360px, 480px, 768px, 1024px, 1280px.
- **Mobile priorities:** one column; collapsible nav; deadline cards stacked; filters wrap or scroll horizontally; tables become cards; tap targets ≥44px; body text ≥16px; sticky "Open SANA" only if it does not obscure content.
- **Desktop priorities:** two-column overview sections; in-page navigation; larger calendars; hover states only as enhancement.
- **Tables:** never require horizontal scrolling on mobile; use card layouts or disclosure for long tables.
- **Calendar:** list view on mobile with month grouping; optional grid view on desktop.
- **Images:** responsive `srcset`, lazy loading below the fold, alt text.
- **Print:** dedicated print styles for checklists, planners and interview prep.
- **Testing devices:** iPhone SE/13, a mid-range Android phone, iPad, MacBook and a Windows laptop; Chrome, Safari, Firefox and Edge.

### 3.10 Accessibility and usability

**Target:** WCAG 2.2 AA.

- Semantic HTML: one `h1` per page, logical heading order, landmarks (`header`, `nav`, `main`, `footer`).
- Skip link; visible keyboard focus; logical tab order; no keyboard traps.
- Colour contrast: 4.5:1 for body text, 3:1 for large text and UI components; never use colour alone to distinguish strands or status.
- Text resizing to 200% without loss of content; responsive layout at 320px width.
- Alt text for meaningful images; decorative images marked as such; captions/transcripts for video.
- Reduced motion support; no flashing or autoplay.
- Forms: visible labels, instructions, error identification, error suggestions, no time limits.
- Plain language: define acronyms; use short sentences; provide a glossary.
- Language attributes for Kazakh/Russian terms if they appear (e.g., `lang="kk"`).
- Screen-reader testing: VoiceOver (macOS/iOS) and NVDA (Windows) if available.
- Automated checks: axe DevTools and Lighthouse; manual keyboard and zoom checks.
- Usability testing with 3–5 students: ask them to find SANA, the next deadline, one service idea, and interview preparation. Observe; do not explain; fix the top three problems.

### 3.11 Technical plan: architecture and recommended stack

**Recommendation: a static, content-first website with no backend.**

| Option | Pros | Cons | Best when |
|---|---|---|---|
| **Static site** (Astro or plain HTML/CSS/JS + JSON/Markdown) | Fast, secure, cheap/free, easy to version, excellent performance, full design control | Requires Git/build or a CMS for non-technical edits; content changes need a deploy | **Recommended** for a custom, student-friendly experience with a student web team |
| **Google Sites** | No code; school-managed; easy for staff to edit; Google Workspace integration | Limited layout/interaction; weaker filters; harder to maintain structured content; no version control | School requires Google Sites, or the coordinator must edit without technical support |
| **Next.js/React** | Powerful; future app features | Overkill; more dependencies; higher maintenance and hosting complexity | Only if the site later becomes a real application (not expected) |

**Recommended architecture**

```
Content files (Markdown/JSON)
        ↓
Static build (Astro / Eleventy)  →  Static HTML/CSS/JS
        ↓
CDN hosting (GitHub Pages / Cloudflare Pages / Netlify)
        ↓
Student browser  →  External link to SANA
```

- **No backend, no database, no login, no student submissions.**
- **Content model:** separate files for `calendar`, `ideas`, `stories` (consented), `faqs`, `site` metadata; page content in Markdown. This keeps updates predictable and makes it easy to validate dates and categories.
- **Forms:** use a Google Form or `mailto:` link for contact; do not collect student data on the site.
- **Search:** Pagefind (static) in Phase 2 if needed.
- **Analytics:** privacy-friendly (e.g., Plausible/GoatCounter) or none. No cookies by default; comply with school policy.
- **Hosting:** GitHub Pages/Cloudflare Pages/Netlify for static; Google Sites if required. Preferred domain: a school subdomain (e.g., `cas.english-school.kz`) if IT approves; otherwise a free host URL.
- **SEO:** title/meta description per page, Open Graph, sitemap; `noindex` if the site is internal.
- **Security:** static hosting has a small attack surface; keep dependencies updated; use HTTPS; external links `rel="noopener"`; no secrets in the repo.
- **Browser support:** current Chrome, Safari, Firefox and Edge; core content works without JavaScript; progressive enhancement for filters and prompt tools.
- **Performance targets:** LCP < 2.5s on a typical 4G connection; Lighthouse performance/accessibility ≥90; optimized images (WebP/AVIF), lazy loading, subset fonts or system fonts.

**Decision pending:** if the school requires Google Sites, the content plan still applies, but the filterable idea bank, reflection prompt selector and interactive calendar may need to become simpler static pages. That trade-off must be accepted before design.

### 3.12 Content architecture and authoring model

**Content types and fields**

| Content type | Purpose | Required fields | Appears on |
|---|---|---|---|
| Guide page | Core explanation of one topic | Title, summary, audience (DP1/DP2/all), source label(s), last reviewed, owner, related links | Home and section hubs |
| FAQ item | Quick answer to a common question | Question, short answer, source label, related page | Help, Essentials |
| Idea bank entry | An experience or project idea | Title, strand(s), setting (school/community/online), individual/group, one-off/ongoing, commitment level, description, what you might learn, approval note, source | Experiences & Projects |
| Calendar event | A school opportunity or deadline | Title (English + original name), date, strand(s), audience, purpose, evidence expected, deadline, status (confirmed/TBC/past), owner | Calendar & Interviews |
| Download | A handbook, template or checklist | Title, file type/size, version, last updated, description | Help |
| Story / gallery item (Phase 2) | A consented example of student learning | Display name or initials, consent status, activity, quote, strand, year group, photo consent, reviewer | Stories & Gallery |
| Glossary term | Definition of jargon | Term, definition, aliases, related page | Help |
| Announcement (optional) | Time-sensitive message | Message, start/end date, link, owner | Home |

**Hierarchy and reuse**

```
Home
├── Section hub (Essentials, Experiences & Projects, etc.)
│   ├── Guide page
│   ├── Linked FAQ / idea / event detail
│   └── Related next step
└── Global components: header, SANA CTA, source badge, footer, last reviewed
```

- Every page has one `H1`, a short summary, source labels, a "last reviewed" date and a named owner.
- Reusable components: source badge, at-a-glance cards, strand card, LO card, stage stepper, deadline card, CTA, download card and consent notice.
- Cross-link rather than duplicate: ideas link to strands, stages and LOs; events link to evidence expectations; FAQs link to the relevant guide page.
- One canonical term per role or concept; use the glossary to explain aliases.

**Authoring and review workflow**

1. **Draft** in Markdown/JSON or the chosen CMS.
2. **Plain-language edit** — remove jargon, shorten sentences, add examples.
3. **Coordinator fact-check** — verify IB vs school rules, dates, event names and approvals.
4. **Consent check** — confirm permission for any student name, quote or photo.
5. **Publish** with a "last reviewed" date and owner.
6. **Review cycle** — calendar monthly; gallery each term; IB rules annually; full content at the start of each academic year.

Content status: `draft → review → published → archived`. Do not publish unresolved conflicts; mark them `To confirm` and link to the CAS office.

**Example content metadata**

```yaml
title: "The CAS project"
audience: "DP1, DP2"
source: "IB + school"
strands: [creativity, activity, service]
stage: "preparation"
los: [LO3, LO4, LO5]
lastReviewed: "2026-12-14"
owner: "CAS Coordinator"
status: "published"
```

This metadata keeps the site consistent and makes future updates safer. It is a content model, not a requirement to build a custom CMS.

### 3.13 Deployment and maintenance strategy

**Environments**

- Local development → staging/preview → production.
- Every content change goes through a preview and a coordinator review.

**Content ownership**

- **Content owner:** CAS Coordinator (or a named CAS teacher).
- **Technical owner:** student web team.
- **Backup editor:** one additional staff member or student.
- **Approval:** coordinator signs off on all CAS rules, dates and gallery content.

**Update rhythm**

- Calendar/deadlines: monthly, and immediately when a date changes.
- Gallery: once per term, with consent.
- IB rules/LOs: annual review against the current IB guide; record "last reviewed".
- Links: monthly check; automated link checker if available.
- Full content review: start of each academic year.

**Simple workflow (static option)**

1. Edit a content file or page.
2. Open a pull request; preview deploy.
3. Coordinator reviews the preview.
4. Merge; automatic production deploy.
5. Record the change in a short changelog.

**If no-code editing is required:** add a lightweight Git-based CMS (e.g., Decap CMS) or use Google Sites. Do not build a custom admin panel for this scope.

**Launch plan**

- Soft launch to a small group of DP1/DP2 students; observe tasks.
- Present in a CAS lesson/assembly; share a QR code.
- Collect feedback for two weeks; fix top issues.
- Official launch with a "last reviewed" date and contact route.
- Keep the handbook PDFs available as downloads for offline/reference.

**Budget:** hosting free on GitHub Pages/Cloudflare Pages/Netlify; domain optional (~US$10–15/year); no paid subscriptions required. Google Sites is included with the school's Google Workspace if available.

### 3.14 Success metrics

| Metric | Target | How measured |
|---|---|---|
| Student understanding | 80% of sampled DP1 students answer 3 basic CAS questions correctly | Short pre/post survey in a CAS lesson |
| Findability | 90% can find SANA, the next deadline and one service idea in under 2 minutes | Usability test with 3–5 students |
| Content accuracy | 100% of pages reviewed by the coordinator; no unresolved conflicts published | Review log and sign-off |
| Privacy | 100% of gallery stories have documented consent; no student evidence is uploaded to the site | Consent register and content audit |
| Accessibility | WCAG 2.2 AA spot check passed; Lighthouse accessibility ≥90 | axe/Lighthouse + manual keyboard/zoom test |
| Performance | LCP < 2.5s on 4G; Lighthouse performance ≥90 | Lighthouse/PageSpeed |
| Maintenance | Calendar updated within 3 school days of a change; no broken links | Monthly check |
| Teacher value | Reduction in repeated basic questions; positive coordinator feedback | Qualitative feedback after one term |

### 3.15 MVP acceptance criteria

The MVP is "done" when:

- The 7 MVP pages are live and mobile-responsive.
- Every page has a clear purpose, one primary action and a "last reviewed" date.
- IB requirements, school procedures and tips are visibly labelled.
- SANA is linked prominently, with a clear disclaimer that the site is not the official record.
- The calendar shows upcoming dates and hides/archives past ones; unresolved dates are marked "TBC".
- The idea bank can be filtered by strand and setting.
- The reflection prompt selector works without collecting data.
- The project planner and interview checklist are downloadable/printable.
- The FAQ and glossary cover the top 15 student questions.
- Keyboard navigation, contrast, alt text and reduced motion pass a manual check.
- The coordinator has reviewed and approved all CAS content.
- The site is deployed to a stable URL with HTTPS.
- A content owner and update workflow are documented.

---

## 4. Phase 3 — Content mapping

### 4.1 Source key

- **AES** = *Handbook AES 2025–2026* (PDF); page numbers are the printed page numbers.
- **CSH** = *CAS Student Handbook 2026–2027* (DOCX); section numbers are used because there are no stable page numbers.
- **IB** = official IB CAS page (updated February 2026) and IB CAS guide (2015, for students graduating 2017 and after).
- **TBD** = not supplied or not yet confirmed.

### 4.2 Content mapping table

| Source | Relevant topic | Website section | Required content | Priority |
|---|---|---|---|---|
| AES p. 2 | Portfolio platform; coordinator contact | Portfolio & SANA; Help | Explain the current platform; link to the confirmed platform (SANA or Teams); coordinator email and office hours; resolve the platform conflict | P0 |
| AES p. 7 | CAS definition; core of the DP; school values | Home; CAS Essentials | Plain-language definition; "heart of the DP"; companionship, integrity, respect | P0 |
| AES pp. 7–9 | Three strand definitions | Experiences & Projects | Creativity, Activity, Service definitions and examples | P0 |
| AES p. 8 | Completion requirements | CAS Essentials; Calendar | 18 months; balance; portfolio; seven LOs; CAS project; three interviews | P0 |
| AES p. 10 | What is NOT CAS | CAS Essentials | Five qualifying questions; examples of what does not count | P1 |
| AES p. 11 | CAS aims | CAS Essentials | Short summary, not a full page | P2 |
| AES pp. 12–13 | Seven learning outcomes and descriptors | CAS Essentials | All seven LOs; student-friendly explanations; reflection prompts | P0 |
| AES p. 14 | Student responsibilities | CAS Essentials; roles | Checklist of responsibilities | P1 |
| AES p. 15 | CAS experiences; criteria | Experiences & Projects | Definition; single vs ongoing; criteria; examples; "not part of DP course requirements" | P0 |
| AES pp. 16–17 | Five CAS stages | Experiences & Projects | Stage cards; guiding questions; example; flexible/non-linear note | P0 |
| AES p. 18 | CAS project | Experiences & Projects | Collaborative; ≥1 month; any strand combination; examples; individual contribution | P0 |
| AES p. 19 | Service project ethics | Experiences & Projects | Authentic need; reciprocity; unpaid/voluntary; risk; approval; partnership; local vs international service; continuation where relevant | P0 |
| AES pp. 20–22 | Reflection | Reflection & Evidence | Four elements; three levels; prompts; formats; reflection is/is not; feedback | P0 |
| AES p. 23 | Three formal interviews | Calendar & Interviews | Purpose, timing, preparation; mentor records | P0 |
| AES p. 24 | CAS timetable | Calendar & Interviews | DP1/DP2 milestones; Project Week; formal interviews; flag conflicts | P0 |
| AES pp. 26–27 | Glossary | Help | CAS adviser, supervisor, coordinator, collaborative, community, global, experience, interview, LO, reflection | P1 |
| AES pp. 28–30 | 50 project ideas | Experiences & Projects | Curated, attributed examples; not a verbatim copy; local relevance check | P1 |
| CSH §1 | Welcome; CAS philosophy | Home; CAS Essentials | Student-centred tone; "your journey, your choices, your growth" | P1 |
| CSH §2.1–2.2 | What CAS is; assessment | CAS Essentials | Required for the diploma; not formally graded; coordinator reviews evidence | P0 |
| CSH §2.3 | 18 months; no hours requirement | CAS Essentials; FAQ | Explicit myth-busting: no universal hours requirement | P0 |
| CSH §2.4 | Successful completion | CAS Essentials; checklist | Regular engagement; balance; project; LOs; portfolio; interviews; personal growth | P0 |
| CSH §3 | Three strands with examples and questions | Experiences & Projects | Definitions; local examples; questions to consider; service reminder | P0 |
| CSH §4 | CAS experiences; meaningful experience; student-initiated | Experiences & Projects | What counts; self-initiated; approval before starting | P0 |
| CSH §5 | Five stages; English Buddy Club example | Experiences & Projects | Stage table; example; flexible/non-linear warning | P0 |
| CSH §6 | CAS project requirements, examples, structure, individual responsibility | Experiences & Projects | Requirements; project table; structure; group vs individual evidence | P0 |
| CSH §7 | Seven LOs with reflection questions | CAS Essentials | LO descriptions; questions; "not every experience needs every LO" | P0 |
| CSH §8 | Reflection guide | Reflection & Evidence | Why; three levels; prompts; formats; evidence vs reflection | P0 |
| CSH §9 | SANA portfolio | Portfolio & SANA | What it is; what to include; evidence; organisation; update frequency | P0 |
| CSH §10 | CAS stages and SANA | Portfolio & SANA | Mapping table; example (Charity Book Drive); clarify that the five stages do not need to be five separate SANA entries | P1 |
| CSH §11 | CAS interviews and monitoring | Calendar & Interviews | Interview 1/2/3; preparation; monitoring is not a competition | P0 |
| CSH §12 | School CAS calendar 2026–27 | Calendar & Interviews | Events; strands; purpose; evidence; deadlines; pathways (suggestions, not compulsory) | P0 |
| CSH §13 | School deadlines and expectations | Calendar & Interviews; checklists | 7 days before; within 3 days after; monthly review; school procedure label | P0 |
| CSH §14 | DP2 completion plan | Calendar & Interviews; DP2 pathway | Monthly focus; student responsibilities; final reflection questions | P1 |
| CSH §15 | Responsibilities | CAS Essentials; roles | Student, coordinator, adviser/supervisor responsibilities | P1 |
| CSH §16 | Safety, ethics, consent, privacy | Help; Experiences & Projects | Permission; risk; inclusion; photo consent; ethical participation; school approval | P0 |
| CSH §17 | CAS Gallery | Stories & Gallery (P1) | What it is; 3-minute presentation; 4–5 slides; strong presentation criteria | P1 |
| CSH §18 | Completion checklist | Portfolio & SANA; Help | Engagement; learning; portfolio; interviews; final reflection | P1 |
| CSH §19 | Final message | Home | Short, encouraging statement; not a separate page | P2 |
| IB CAS page (Feb 2026) | Three strands; seven LOs; CAS project; not formally assessed; DP core | CAS Essentials | Verify and summarise; link to official IB source | P0 |
| IB CAS guide (2015) | 18 months; three interviews; five stages; project ≥1 month; portfolio | CAS Essentials; Calendar | Verify school wording; cite as official framework | P0 |
| TBD | Miss Aigerym's original instructions | Whole site | Required before final scope | **Blocking** |
| TBD | Two external books | Whole site | Page-level mapping once supplied | **Blocking for book references** |

### 4.3 Official vs school-specific — quick classification

**Official IB requirements (must not be contradicted):**

- CAS is a core DP component; completion is required for the diploma; not formally graded.
- Three strands: Creativity, Activity, Service.
- Regular engagement for at least 18 months, with reasonable balance.
- No universal hours requirement.
- Seven learning outcomes; evidence of all seven by completion.
- Five CAS stages.
- At least one collaborative CAS project lasting at least one month.
- Three formal documented interviews.
- A CAS portfolio of evidence and reflection.
- Service must be authentic, reciprocal, unpaid/voluntary and respectful; safety and ethics apply.
- CAS experiences must not be used for DP course requirements.

**School-specific procedures (can be updated by the school; must be labelled):**

- SANA as the official portfolio platform (current handbook).
- Microsoft Teams/Class OneNote as the older platform (needs resolution).
- School CAS calendar, event names, dates and pathways.
- Internal deadlines: 7 days before, within 3 days after, monthly review.
- DP2 completion plan and monitoring.
- CAS Gallery format and presentation expectations.
- Portfolio structure, evidence guidance and update frequency.
- Interview timing and mentor records.
- School values, branding, contact details and approval processes.
- Google Sites as a possible hosting route.

**Hybrid (IB framework + school procedure):**

- Reflection guidance and prompts.
- CAS project structure and individual contribution.
- Service ethics, consent and risk assessment.
- Completion checklist.

**Rule for the website:** if an IB rule and a school procedure differ, show both, explain which is which, and link to the coordinator. Never silently overwrite an IB requirement with a local habit.

### 4.4 Book integration plan (once the two books are supplied)

1. Scan the table of contents, index and chapter summaries.
2. Identify only content relevant to the website's purposes: CAS theory, experiential learning, reflection, service learning, project planning, student examples, assessment/feedback.
3. Summarise in original wording; do not copy long passages.
4. Tag each insight to a website section and a source page.
5. Add page-level citations to the content mapping table.
6. Ask the coordinator to confirm any interpretation before publishing.
7. Keep a "further reading" list rather than reproducing the books.

### 4.5 Copyright and attribution

- Do not reproduce long passages from the handbooks or books.
- The 50 project ideas in AES pp. 28–30 are attributed there to a Lanterna Education IB Blog list. Use a small, curated, attributed selection, or write original examples; do not copy the full list.
- Use the IB name and logo only as permitted; do not imply IB endorsement of the website.
- Student photos, names and reflections require documented consent; credits should be visible.
- Link to official sources rather than copying them.

---

## 5. Phase 4 — Development roadmap

### 5.1 Phase overview

| Phase | Scope | Duration | Effort | Exit criteria |
|---|---|---|---:|---|
| **Phase 0 — Discovery & approval** | Answer blocking questions; gather assets; confirm platform, audience, language, consent; content audit | 2–3 days | 6–10 h | Signed brief; decisions recorded |
| **Phase 1 — MVP** | 7 core pages; design system; responsive build; idea bank; reflection prompts; calendar; downloads; FAQ; SANA link; accessibility; QA; deploy | 3–4 weeks part-time | 40–60 h | MVP acceptance criteria met; coordinator sign-off |
| **Phase 2 — Enhancements** | Stories/Gallery; DP1/DP2 pathways; search; local checklist; CMS/Sheets; analytics; translations if confirmed | 2–4 weeks | 30–50 h | Phase 2 features tested and approved |
| **Phase 3 — Optional** | SANA integration, AI adviser, accounts — only with explicit approval and a clear educational/safeguarding case | Not scheduled | 40+ h | Separate decision; not recommended for now |
| **QA & launch** | Content review; accessibility; responsive; performance; privacy; link check; soft launch; feedback | 3–5 days | 10–15 h | Launch checklist complete |

### 5.2 MVP backlog

| ID | Item | Purpose | Complexity | Priority | Acceptance criteria |
|---|---|---|---|---|---|
| M1 | Information architecture + content outline | Prevent scope creep and missing content | Low | P0 | Sitemap and page briefs approved |
| M2 | Design system (type, colour, spacing, components, labels) | Consistent, accessible, school-appropriate UI | Medium | P0 | Components documented; contrast checked |
| M3 | Home page | Orient students and route them quickly | Low | P0 | DP1/DP2 paths; next deadline; SANA link |
| M4 | CAS Essentials | Explain requirements in plain language | Medium | P0 | All key questions answered; labels present |
| M5 | Experiences & Projects + idea bank | Help students choose and plan | Medium | P0 | Filters work; 15–20 curated ideas |
| M6 | Reflection & Evidence + prompt selector | Improve reflection quality | Medium | P0 | Prompts by stage/LO; no data collection |
| M7 | Portfolio & SANA | Direct official work correctly | Low | P0 | Clear disclaimer; link; update rhythm |
| M8 | Calendar & Interviews | Show upcoming dates and preparation | Medium | P0 | Date-aware; past events archived; TBC handling |
| M9 | Help & Resources | FAQ, glossary, downloads, contact | Low | P0 | Top 15 questions; files accessible |
| M10 | Responsive + accessibility pass | Usable on phones and with assistive tech | Medium | P0 | 320px–1440px; keyboard/contrast checks |
| M11 | Print styles | Checklists and planners usable offline | Low | P0 | Clean print preview |
| M12 | Content review with coordinator | Accuracy and trust | Low | P0 | Written sign-off |
| M13 | Deployment + handover | Stable URL; maintainable | Low | P0 | HTTPS; README; content owner named |
| M14 | Usability test with 3–5 students | Validate findability | Low | P1 | Top 3 issues fixed |
| M15 | Stories & Gallery | Celebrate impact safely | Medium–High | P1 | Consent policy applied; curated only |

### 5.3 Phase 2 improvements

- Stories & Gallery with a consent workflow and curated examples.
- DP1/DP2 "start here" pathways with term-by-term checklists.
- Search (Pagefind) if the content grows beyond ~20 pages.
- Local-only planning checklist (browser storage) with a clear "not official" label.
- Simple CMS or Google Sheets-driven calendar for non-technical updates.
- Parent/community page, if the school wants one.
- English/Russian/Kazakh toggle, only if confirmed and resourced.
- Privacy-friendly analytics and a feedback form.
- Enhanced calendar filters and "add to calendar" links.
- Downloadable/printable portfolio planning pack.

### 5.4 Optional advanced features (not recommended without a strong reason)

| Feature | Educational value | Complexity | Recommendation |
|---|---|---|---|
| SANA integration/SSO | Removes double entry | High; API/security/privacy dependency | Defer; link out first. Only with school IT and vendor approval. |
| AI reflection assistant | Could prompt deeper reflection | High; accuracy, privacy, integrity risk | **Do not build** for now. Use curated prompts. |
| Student accounts and submissions | Would centralise work | High; duplicates SANA; safeguarding risk | **Do not build.** |
| Leaderboards/badges/hours | Motivational for some | Low | **Do not build.** Contradicts CAS's purpose and the no-hours rule. |
| Public student portfolios | Showcase | High; consent risk | **Do not build.** Curated stories only. |
| Multilingual site | Inclusion | High content/maintenance cost | Build only if the school confirms it can maintain translations. |

### 5.5 Testing and quality assurance

**Content QA**

- Coordinator reviews every page against the current handbook and IB guide.
- Resolve C1–C4 before publishing dates/platform instructions.
- Check spelling of school name, event names, names of people and Kazakh terms.
- Verify every link, especially SANA and IB resources.
- Record "last reviewed" dates.

**Functional QA**

- Navigation, filters, prompt selector, downloads, print layouts.
- External links open correctly; no broken links.
- Forms/mailto work; no unexpected data collection.
- Calendar handles past dates, upcoming dates, TBC and timezone correctly.

**Accessibility QA**

- Keyboard-only pass; visible focus; no traps.
- Screen reader spot check (VoiceOver/NVDA).
- Colour contrast; 200% zoom; 320px width.
- Alt text, headings, labels, captions.
- Reduced motion.

**Responsive QA**

- iPhone SE/13, Android mid-range, iPad, laptop.
- No horizontal scroll; tap targets; readable text.
- Tables/cards reflow correctly.

**Performance QA**

- Lighthouse performance/accessibility ≥90 target.
- Image compression; lazy loading; font loading.
- Test on a throttled 4G connection.

**Privacy/safeguarding QA**

- No student names/photos/reflections without consent.
- No public evidence uploads.
- No analytics/cookies without approval.
- Consent register complete for gallery content.

**Usability QA**

- 3–5 students complete four tasks: find SANA, find the next deadline, find a service idea, prepare for an interview.
- Observe; fix the top three issues; retest.

### 5.6 Final presentation to the teacher

**Format:** 10–15 minutes + questions.

1. **Problem and evidence** (2 min): the gaps found in the two handbooks; what students actually ask.
2. **Requirements** (2 min): confirmed vs recommended vs to-confirm; the IB/school distinction.
3. **Solution** (3 min): sitemap, key pages, features; why the site is not SANA.
4. **Live demo** (4 min): DP1 journey; DP2 audit; reflection prompt; interview prep; SANA link.
5. **Design and accessibility** (1 min): mobile, labels, contrast, plain language.
6. **What is not included and why** (1 min): no portfolio, no hours, no AI, no public evidence.
7. **Risks and open questions** (1 min): platform conflict, language, consent, maintenance.
8. **Next steps and approval request** (1 min).

**Materials to leave behind:** this proposal, the sitemap, the content map, the QA checklist, and a one-page "what we need from you" list.

### 5.7 Relative timeline

| Week | Focus | Output |
|---|---|---|
| Week 0 | Approval, blocking questions, assets | Signed brief; platform/audience/language decisions |
| Week 1 | Content audit, IA, wireframes, design system | Approved sitemap and page briefs; visual direction |
| Week 2 | Build core pages, idea bank, calendar, prompts | Working staging site |
| Week 3 | Content entry, responsive, accessibility, QA | Review build; coordinator feedback |
| Week 4 | Fixes, soft launch, handover | Live MVP; documentation; launch feedback |
| Weeks 5–8 | Phase 2 (optional) | Gallery, search, CMS, translations as approved |

### 5.8 Roles and responsibilities

| Role | Responsibility |
|---|---|
| **Student project lead / developer** | Build, deploy, technical QA, documentation |
| **Student designer / content editor** | UI, content drafting, plain-language editing, image sourcing |
| **CAS Coordinator (Miss Aigerym)** | Requirements, accuracy, approval, consent oversight, launch endorsement |
| **CAS advisers / teachers** | Review specific sections; share with students; feedback |
| **School IT** | Hosting/domain approval; SANA link; security requirements |
| **School leadership** | Approve public content and branding; resolve policy questions |

---

## 6. Phase 5 — Final deliverable and approval

This document is the Phase 5 deliverable: a review-ready proposal, not a coded website. Development should begin only after the blocking questions are answered and the MVP scope is approved.

### 6.1 Approval checklist

- [ ] Confirm Miss Aigerym's original brief and assessment criteria.
- [ ] Confirm the official portfolio platform (SANA vs Teams/OneNote) and provide the URL.
- [ ] Confirm the website's role: public guide, internal guide, or living handbook.
- [ ] Confirm audience and access (students only vs parents/community; public vs login).
- [ ] Confirm language(s) and translation ownership.
- [ ] Confirm hosting/platform (static vs Google Sites) and domain.
- [ ] Confirm consent/privacy policy for student stories and photos.
- [ ] Approve the MVP sitemap and feature list.
- [ ] Confirm the current cohort/year and calendar update owner.
- [ ] Resolve interview timing, project milestone, Project Week vs CAS Gallery.
- [ ] Provide branding assets and official school name.
- [ ] Provide the two books (if different from the handbooks).
- [ ] Name the content owner and backup editor.
- [ ] Agree the launch date and presentation date.

### 6.2 Definition of Done (MVP)

The MVP is complete when the 7 pages are live, accessible, mobile-responsive, content-reviewed, privacy-safe, and connected to SANA; the coordinator has signed off; and a named owner can update the calendar without developer help.

---

## 7. Risks and mitigations

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| Missing teacher brief/books leads to the wrong product | High | High | Treat B1–B9 as blocking; do not design final content until answered |
| SANA vs Teams conflict confuses students | High | High | Confirm platform; use 2026–27 handbook as primary; remove/archive old instructions |
| Privacy/consent breach from stories or photos | Medium | High | No public evidence; curated gallery; documented consent; minimal personal data |
| Outdated calendar/deadlines | High | Medium | Date-aware display; named owner; termly review; "last updated" |
| Scope creep | High | Medium | MoSCoW; 7-page MVP; change control; defer gallery/search |
| Maintenance burden after handover | Medium | Medium | Simple content model; CMS/Sheets if needed; documentation; backup editor |
| Language mismatch | Medium | High | Confirm before design; if bilingual, plan resources and translation review |
| School IT/hosting restrictions | Medium | Medium | Confirm Google Sites vs static; prepare fallback; involve IT early |
| Accessibility gaps | Medium | Medium | WCAG 2.2 AA target; manual testing; plain language; student usability tests |
| Copyright/attribution issues | Medium | Medium | Summarise; attribute; link; do not reproduce long passages or the full idea list |
| IB guidance changes | Low–Medium | High | Coordinator verifies current guide; annual review; link to official IB source |
| Branding assets delayed | Medium | Low–Medium | Use a neutral provisional palette; swap assets later; do not invent a school logo |
| Low student adoption | Medium | Medium | Launch in lessons/assembly; QR code; teacher endorsement; feedback loop |
| Website treated as official completion record | Low–Medium | High | Persistent disclaimer; "SANA is the official record"; no completion badges |
| Conflicting documents create a third source of truth | High | High | Label every rule; one content owner; resolve conflicts before publishing; show "last reviewed" |

---

## 8. Questions requiring teacher clarification

### 8.1 Blocking — answer before design/build

| ID | Question | Why it matters |
|---|---|---|
| B1 | Can you share Miss Aigerym's original instructions/messages and the assessment brief for this website? | The brief refers to them, but they were not supplied. We cannot claim to meet requirements we have not seen. |
| B2 | Which platform is official for 2026–27: **SANA** or **Microsoft Teams/Class OneNote**? What is the SANA URL, and is login required? | The two handbooks conflict. Publishing the wrong instructions would cause students to use the wrong system. |
| B3 | What is the website's role: a public information site, an internal student guide, or a "living" replacement for the handbook? Should it complement SANA? | Determines content, privacy, hosting and scope. |
| B4 | Who is the audience: students only, or also parents, teachers and community partners? Should it be public or behind a login? | Public student content creates consent/safeguarding risk; login adds complexity. |
| B5 | What language(s) are required: English only, English + Russian, English + Kazakh, or all three? Who translates and approves? | Language doubles/triples content and maintenance; it must be planned from the start. |
| B6 | Does the school require **Google Sites**, or may we host a custom static site? Is there an approved domain and IT process? | The 2026–27 handbook mentions Google Sites; this affects the entire technical plan. |
| B7 | What is the school's consent/privacy policy for publishing student names, photos, reflections and gallery stories? | A public gallery without consent is a safeguarding risk. |
| B8 | What are Miss Aigerym's non-negotiable features and success criteria? Is there anything we must include or must not include? | Ensures the site meets the actual assignment, not just our interpretation. |
| B9 | Can you provide the two books (or the relevant chapters) that the brief refers to? | Without them, page-level book mapping and some educational content cannot be completed. |

### 8.2 Important — answer before launch

| ID | Question | Why it matters |
|---|---|---|
| I1 | Which cohort/year should the site serve? The 2026–27 calendar is partly past as of December 2026. Should we show only upcoming events, archive past ones, or prepare for 2027–28? | Prevents launching with stale deadlines. |
| I2 | Which interview timing is correct: two interviews in DP1 + one in DP2 (AES p. 23), or one in DP1 + two in DP2 (AES p. 24)? | Students need the right preparation at the right time. |
| I3 | When must the CAS project be completed: by the interim interview (AES p. 23) or later in DP2 (CSH §14)? | Affects DP1 planning and the calendar. |
| I4 | Are "Project Week CAS AES" (March) and the "CAS Gallery" (May) the same event, a sequence, or separate events? | Avoids confusing students and duplicating dates. |
| I5 | What are the official school name, logo, colours, fonts and photo permissions? Is the coordinator contact on AES p. 2 current? Can we use real activity photos? | Needed for a credible, school-appropriate design and contact page. |
| I6 | Who owns and updates the site after launch? How often? Do they need a no-code editor? | A site without an owner becomes outdated. |
| I7 | May we use the 50 project ideas from AES pp. 28–30 (attributed to Lanterna Education), or should we write original examples? | Copyright/attribution and local relevance. |
| I8 | Are there restrictions on using the IB name/logo, linking to the IB CAS guide, or linking to SANA? | Avoid implying IB endorsement or breaching brand rules. |

### 8.3 Later — can follow after approval

| ID | Question | Why it matters |
|---|---|---|
| L1 | Is privacy-friendly analytics allowed? Are cookies or consent banners required? | Affects tooling and privacy compliance. |
| L2 | What devices/browsers do students use? Are there specific accessibility requirements? | Informs testing and performance targets. |
| L3 | What is the desired launch date and presentation date? Who needs to attend the final presentation? | Sets a realistic timeline and approval gate. |

---

## 9. Recommended next steps

1. **Review this proposal** and mark decisions/edits.
2. **Send Section 8 to Miss Aigerym** (especially B1–B9) and request the missing books, messages, branding and SANA details.
3. **Confirm the platform and audience** before any design work.
4. **Approve the MVP scope**: 7 pages, no accounts, no portfolio, no AI, no hours tracker.
5. **Schedule a 30-minute kickoff** with the coordinator to resolve conflicts and agree the content owner.
6. **Start Phase 0**: content audit, sitemap, wireframes, design direction, success metrics.
7. **Do not start coding** until the blocking questions are answered and the scope is signed off.

---

## Appendix A — Assumptions

- The two provided handbooks are the main source of truth for school-specific rules.
- The 2026–27 handbook supersedes the 2025–26 handbook where they conflict, pending teacher confirmation.
- SANA is the current official portfolio platform, pending confirmation.
- The site is primarily for students, with a possible public showcase; no student personal data will be published without consent.
- The school can provide a logo/colour palette or approve a neutral provisional palette.
- A student team can maintain a static site, or the school can use Google Sites.
- The site will link to SANA rather than integrate with it.
- English is the initial language, pending confirmation of Russian/Kazakh needs.
- No budget is assumed beyond an optional domain; hosting can be free.
- The website is a guidance and planning tool, not an assessment or completion system.

## Appendix B — Glossary (short)

- **CAS:** Creativity, Activity, Service — a core component of the IB Diploma Programme.
- **CAS Coordinator:** the person responsible for the school's CAS programme.
- **CAS Adviser:** a teacher/staff member who supports individual or groups of CAS students.
- **CAS Supervisor:** a person who oversees a specific CAS experience when needed.
- **CAS experience:** a specific activity or series of activities in one or more strands.
- **CAS project:** a collaborative, sequential series of CAS experiences lasting at least one month.
- **CAS stages:** investigation, preparation, action, reflection, demonstration.
- **Learning outcomes (LOs):** the seven outcomes students must demonstrate by completion.
- **Portfolio:** the collection of evidence and reflections; at IAES №81, SANA is the official platform.
- **SANA:** the school's official CAS portfolio platform (per the 2026–27 handbook).
- **Reflection:** the process of describing, feeling, generating ideas and asking questions to learn from experience.
- **DP1/DP2:** the two years of the IB Diploma Programme.

## Appendix C — Content labels (recommended UI)

Use these consistently across the site:

| Label | Meaning | Example |
|---|---|---|
| **IB requirement** | Required by the IB CAS framework | "CAS continues for at least 18 months." |
| **School procedure** | A local rule, deadline or platform | "Upload evidence to SANA within three days of a school event." |
| **Good practice** | Helpful advice, not a rule | "Choose an experience you actually care about; it will be easier to reflect on." |
| **Myth-busting** | A common misconception corrected | "There is no universal IB requirement to complete a set number of CAS hours." |
| **To confirm** | Unresolved; do not treat as final | "Interview 2 timing is being confirmed by the CAS office." |

## Appendix D — References and citation notes

- **AES** — *Handbook AES 2025–2026*, International Astana English School №81 (school PDF, 30 pp.). Cited by printed page number.
- **CSH** — *CAS Student Handbook 2026–2027*, International Astana English School №81 (school DOCX). Cited by section number.
- **IB** — International Baccalaureate Organization. *Creativity, activity, service* (programme page, updated February 2026). https://www.ibo.org/programmes/diploma-programme/curriculum/dp-core/creativity-activity-and-service/ (accessed 14 December 2026).
- **IB CAS guide** — International Baccalaureate Organization. *Creativity, activity, service guide* (2015, for students graduating in 2017 and after). https://www.ibo.org/globalassets/new-structure/university-admission/pdfs/subject-guides/cas-guide.pdf (accessed 14 December 2026).
- **Lanterna Education IB Blog** — "50 CAS Project Ideas", as cited in AES pp. 28–30. This proposal does not reproduce the full list.
- **Two external books** — not supplied; no page-level citations are possible. If these are the two handbooks above, the mapping is complete for the supplied materials. If they are different, they must be provided before the content map can be finalised.

---

*End of proposal — version 0.1. No development has started. Please return decisions on Section 8 before design begins.*
