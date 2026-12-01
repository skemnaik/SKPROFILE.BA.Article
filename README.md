# Enterprise Product Architecture & AI Engineering Articles

**Author:** Suresh Kemnaik  
**Specialization:** Principal Business Analyst & Forward Deployed AI Solutions Architect  
**Live Site Entrypoint:** [`index.html`](./index.html)

This repository contains a comprehensive suite of enterprise thought leadership articles, architectural diagrams, and production toolkits bridging Business Analysis, Requirements Engineering, Enterprise Architecture, and Forward Deployed AI Engineering.

---

## 📚 Articles Overview

Each article is available as an interactive web page (with dark/light themes, active Table of Contents, responsive SVG diagrams, and one-click copy buttons) as well as a standalone Markdown document in [`articles-markdown/`](./articles-markdown/).

| # | Article | Date of Publish | Core Skill Involved | Read Time | Web Page | Markdown Document |
|---|---------|-----------------|---------------------|-----------|----------|-------------------|
| **1** | **Modern Business Analyst Practice and Industry Tools** | 10-Nov-2026 | Business Analysis, Agile Delivery & Requirements Engineering | 9 min | [`ba-practice-tools.html`](./ba-practice-tools.html) | [`01-Business-Analyst-Practice-and-Tools.md`](./articles-markdown/01-Business-Analyst-Practice-and-Tools.md) |
| **2** | **The Art of the BRD: Requirements That Survive the Build** | 11-Oct-2024 | Enterprise Requirements Architecture, Stakeholder Alignment & UML | 8 min | [`art-of-the-brd.html`](./art-of-the-brd.html) | [`02-The-Art-of-the-BRD.md`](./articles-markdown/02-The-Art-of-the-BRD.md) |
| **3** | **The Forward Deployed Engineer (FDE): The Elite Bridge Between AI Prototypes & Enterprise Production** | 09-Nov-2026 | AI Engineering, System Design & Enterprise Delivery | 10 min | [`forward-deployed-engineer.html`](./forward-deployed-engineer.html) | [`03-Forward-Deployed-Engineer.md`](./articles-markdown/03-Forward-Deployed-Engineer.md) |
| **4** | **From Prompt to PRD: AI-Assisted Requirements Engineering & Sprint Management** | 01-Feb-2025 | Generative AI, Prompt Engineering & Sprint Orchestration | 9 min | [`prompt-to-prd.html`](./prompt-to-prd.html) | [`04-From-Prompt-to-PRD-AI-Assisted-Requirements.md`](./articles-markdown/04-From-Prompt-to-PRD-AI-Assisted-Requirements.md) |

---

## 🛠️ Downloadable Enterprise Templates & Toolkits

All supporting resources referenced throughout the articles are pre-packaged in [`templates/`](./templates/):

1. **[Requirements Traceability Matrix (RTM) Template (.csv)](./templates/Requirements_Traceability_Matrix_RTM_Template.csv)**  
   Bi-directional matrix tracing Business Objectives → Epics → Features → User Stories → SIT Test Cases → UAT Scenarios.
2. **[Enterprise BRD Master Template (.md)](./templates/BRD_Enterprise_Template.md)**  
   Structured document blueprint with Scope boundaries (In/Out-of-Scope), CAD Framework (Constraints, Assumptions, Dependencies), RACI matrix, MoSCoW functional requirements, and Stage-Gate sign-offs.
3. **[Sprint-Ready Jira Backlog Sample (.csv)](./templates/Jira_Sprint_Backlog_Sample.csv)**  
   RFC-4180 compliant CSV export with Epics, Stories, Story Points (Modified Fibonacci), Priorities, and Gherkin Acceptance Criteria ready for 1-click import into Jira Software or Azure DevOps Boards.
4. **[Antigravity AI PRD Prompt Chains Pack (.txt)](./templates/Antigravity_AI_PRD_Prompt_Chains.txt)**  
   5-stage copy-paste prompt sequences for AI-assisted requirements drafting, story slicing, NFR definition, and sprint velocity allocation.
5. **[Forward Deployed Engineer Technical Design Document (TDD) Template (.md)](./templates/FDE_Technical_Design_Document_TDD_Template.md)**  
   Technical specification blueprint covering hybrid RAG architecture, vector database RBAC filters, air-gapped Kubernetes deployment, and post-go-live telemetry monitoring.
6. **[Gherkin Acceptance Criteria Cheatsheet (.md)](./templates/Gherkin_Acceptance_Criteria_Cheatsheet.md)**  
   BDD reference guide covering Given-When-Then patterns for happy path, negative validation, boundary limits, and security assertions.

---

## 📊 Embedded SVG Architectural Diagrams

Each article incorporates custom, high-resolution SVG diagrams embedded directly into the HTML:

- **Article 1 (BA Practice & Tools):**
  - *Figure 1:* The 12-Stage Enterprise Business Analysis Delivery Chain
  - *Figure 2:* Cross-Functional Claims Processing Swimlane (Customer vs. Portal vs. SAP Core vs. Finance)
  - *Figure 3:* Bi-Directional Requirements Traceability Matrix Chain
- **Article 2 (The Art of the BRD):**
  - *Figure 1:* Modular Architecture of a High-Impact BRD
  - *Figure 2:* 4-Panel Enterprise UML Modeling Suite (Use Case, Activity with Decision Gateways, Sequence Handshake, State Machine)
  - *Figure 3:* 4-Stage Progressive Sign-Off Pipeline (Peer Review → Architecture Gate → Business Sponsor Sign-off → Baselined)
- **Article 3 (Forward Deployed Engineer):**
  - *Figure 1:* The 8 Core Skills of the Forward Deployed Engineer (Technical Mastery vs. Strategic Soft Skills)
  - *Figure 2:* Enterprise RAG Architecture & Multi-Silo Data Plumbing (OCR → Deduplication → Vector DB + RBAC → LangGraph Agents → Air-Gapped LLM)
  - *Figure 3:* Post-Go-Live Operational Stabilization Loop (Failure Telemetry → Exception Dead-Letter Queue → Business Adoption)
- **Article 4 (From Prompt to PRD):**
  - *Figure 1:* The 5-Stage Antigravity AI Requirements Pipeline
  - *Figure 2:* 3-Phase Agile Delivery Phasing & Story Point Distribution
  - *Figure 3:* Modern AI-Driven Agile Delivery Toolchain (Antigravity AI → Jira/Azure DevOps → Confluence → GitHub CI/CD → Postman)

---

## 💻 Tech Stack & Zero-Dependency Design

The website is engineered with zero external build dependencies:
- **HTML5:** Semantic, accessible markup conforming to WCAG standards.
- **CSS3:** Custom responsive layout, CSS variables, glassmorphism accents, fluid typography, dark/light theme tokens, and print media styles.
- **JavaScript (ES6):** Vanilla controller managing client-side instant search, category filtering, reading progress bar, active Table of Contents scrollspy, theme toggling with `localStorage` persistence, and 1-click clipboard copy.

---

## 🚀 Quickstart: Viewing the Website

### Option 1: Direct File Open
Double click [`index.html`](./index.html) in your file explorer to open it in Chrome, Edge, Firefox, or Safari.

### Option 2: Local HTTP Server
```powershell
# Using npx serve
npx serve .

# OR using Python (if installed)
python -m http.server 3000
```
Open `http://localhost:3000` in your web browser.

---

&copy; 2026 Suresh Kemnaik. All rights reserved.

