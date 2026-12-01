# From Prompt to PRD: AI-Assisted Requirements Engineering

**Author:** Suresh Kemnaik  
**Publication Date:** 01-Feb-2025  
**Core Skill Involved:** Generative AI, Prompt Engineering & Sprint Orchestration  
**Estimated Reading Time:** 9 min read  
**Supporting Assets:** [Download Complete AI PRD Prompt Chains (.txt)](../templates/Antigravity_AI_PRD_Prompt_Chains.txt) | [Download Sprint-Ready Jira Backlog (.csv)](../templates/Jira_Sprint_Backlog_Sample.csv)

---

## Executive Summary: The AI-Augmented Requirements Revolution
Writing an enterprise-grade Product Requirements Document (PRD) traditionally consumes between three to six weeks of stakeholder interviews, back-and-forth email chains, and iterative drafting. When requirements documents take this long to produce, the underlying business assumptions have often shifted before the first sprint even kicks off.

With modern advanced coding assistants like **Antigravity AI**, the role of the Product Manager and Business Analyst is undergoing a tectonic shift. Requirements engineering is no longer about laboriously typing 40 pages of prose from a blank canvas. It is about **orchestrating structured AI prompt chains** to rapidly explore solution spaces, stress-test edge cases, formulate INVEST-compliant user stories, and automatically generate a sprint-ready backlog.

```
┌────────────────────────────────────────────────────────────────────────┐
│                   THE 5-STAGE PROMPT-TO-PRD PIPELINE                   │
├──────────────┬──────────────┬──────────────┬─────────────┬─────────────┤
│   STAGE 1    │   STAGE 2    │   STAGE 3    │   STAGE 4   │   STAGE 5   │
│ Strategic    │ Feature      │ Non-         │ Phasing,    │ Sprint-     │
│ Foundation & │ Slicing &    │ Functional   │ WBS & Story │ Ready Jira/ │
│ Problem      │ Gherkin ACs  │ Gates (NFRs) │ Point       │ ADO Backlog │
│ Framing      │ (INVEST)     │ & Contracts  │ Estimation  │ Export      │
└──────────────┴──────────────┴──────────────┴─────────────┴─────────────┘
```

By following this disciplined methodology, delivery teams compress weeks of discovery into a two-day collaborative sprint while dramatically improving requirement clarity, edge-case coverage, and engineering confidence.

---

## The Enterprise Case Study: Autonomous B2B Invoice Reconciliation Engine
To ground this walkthrough in real-world software delivery, we will use an authentic enterprise problem:
- **Client System:** A mid-market logistics enterprise processing 8,000 invoices monthly across 450 global suppliers.
- **Problem Statement:** 22% of inbound PDF invoices fail automated matching against Purchase Orders (POs) in SAP ERP due to line-item rounding, currency conversion deltas, and missing freight surcharges. Finance teams spend 180 manual hours per week reconciling discrepancies.
- **Target Solution:** An autonomous B2B reconciliation engine that ingests multi-format invoices, reconciles against SAP POs and bank transactions, flags discrepancies within tolerance bands, and orchestrates automated dispute resolution workflows.

---

## Step-by-Step Walkthrough: The 5-Stage Prompt Chain

### Stage 1: Strategic Foundation & Problem Framing
The most common mistake when using AI for PRDs is asking a generic question like *"Write a PRD for an invoice app."* This produces superficial, generic text. Instead, we establish a specialized Persona, clear boundary constraints, and structured output formatting.

#### Production Prompt 1: Strategic Framing
```markdown
[SYSTEM PROMPT]
You are a Principal Product Architect and Senior Business Analyst with 15+ years 
delivering mission-critical fintech platforms. Your output is analytical, 
unambiguous, and focused on verifiable business outcomes.

[USER PROMPT]
We are architecting an enterprise system: "Autonomous B2B Invoice Reconciliation & Dispute Engine".
Context:
- Problem: 22% of PDF invoices fail automatic matching against SAP ERP purchase orders due to pricing variance and tax mismatches.
- Users: Accounts Payable Specialists, Finance Directors, External Vendors.
- Core Integrations: SAP S/4HANA (REST/RFC), Stripe B2B, Document OCR Engine, SMTP Notification Service.

Generate Section 1 & 2 of the Enterprise PRD:
1. Executive Summary & Root-Cause Framing (As-Is vs. To-Be).
2. Strategic Value Drivers & Quantifiable Target Metrics (e.g., % manual time saved, SLA).
3. Explicit Scope: Exactly 5 In-Scope deliverables and 5 explicitly Out-of-Scope boundaries.
4. Persona & Journey Matrix (Persona, Primary Job-To-Be-Done, Friction, Target Success State).
```

#### What Antigravity AI Generates:
- Precise As-Is operational bottlenecks quantified in dollars and hours.
- Defensible out-of-scope boundaries (e.g., explicitly excluding direct supplier factoring and cryptocurrency payments).
- Clean persona profiles with clear job-to-be-done mappings.

---

### Stage 2: Feature Decomposition & Gherkin Acceptance Criteria
Once the strategic boundaries are locked, we instruct the AI to slice capabilities into Epics, Features, and INVEST-compliant User Stories with executable Gherkin acceptance criteria.

#### Production Prompt 2: Feature Slicing
```markdown
[USER PROMPT]
Using the PRD foundation from Stage 1, decompose the solution into:
1. Three core Epics:
   - Epic 1: Multi-Format Ingestion & Layout-Aware OCR Parsing
   - Epic 2: Intelligent Matching & Variance Adjudication Engine
   - Epic 3: Supplier Dispute Workflow & Audit Collaboration Portal
2. Decompose each Epic into 2 concrete Features.
3. For each Feature, author an INVEST-compliant User Story:
   "As a [Persona], I want [Specific Capability], So that [Measurable Business Outcome]."
4. Provide 3 Gherkin (Given-When-Then) Acceptance Criteria scenarios per story:
   - Happy Path (Standard successful operation)
   - Negative Path (Data error or validation breach)
   - Boundary / Edge Case (Timeouts, tax rounding deltas, payload limits)
```

#### Generated Deliverable Highlight (Sample User Story):
> **User Story US-REC-201:**  
> *As an Accounts Payable Clerk, I want the system to automatically reconcile invoice line-items against SAP purchase order lines within a 2.0% currency variance threshold, so that I only review genuine discrepancies.*
>
> ```gherkin
> Scenario: Auto-match invoice with minor currency variance within tolerance
>   Given an inbound invoice from vendor "ACME Logistics" totaling $10,180.00
>   And a corresponding approved SAP Purchase Order #PO-99120 totaling $10,000.00
>   And the active enterprise variance tolerance rule is set to 2.0%
>   When the matching engine runs reconciliation
>   Then the variance of 1.8% should be flagged as "APPROVED_WITHIN_TOLERANCE"
>   And the claim should be scheduled for batch payment clearing
>   And an audit event should be logged in the reconciliation ledger
>
> Scenario: Auto-reject and route to dispute queue when variance exceeds 2.0%
>   Given an inbound invoice totaling $10,850.00 against PO #PO-99120 ($10,000.00)
>   When the matching engine runs reconciliation
>   Then the system should reject auto-settlement
>   And set invoice status to "DISCREPANCY_DISPUTE_PENDING"
>   And dispatch a notification to the assigned AP Specialist with line delta highlighting
> ```

---

### Stage 3: Non-Functional Architecture & Integration Gates
Software is only as good as its underlying resiliency. We instruct the model to produce hard architectural constraints and integration matrices.

#### Production Prompt 3: Enterprise NFRs
```markdown
[USER PROMPT]
Act as Lead Solution Architect. Formulate the Non-Functional Requirements (NFRs) 
and Integration Matrix for the Invoice Reconciliation Engine:
1. Performance: p50/p95/p99 latency targets, peak invoice throughput (invoices/min).
2. Resiliency & Availability: High-Availability SLA %, RTO, and RPO.
3. Security & Governance: Data at rest / transit encryption, SOX compliance, RBAC, WORM audit trails.
4. Integration Matrix Table: Source, Destination, Protocol, Data Schema, Frequency, and Error / Retry handling.
```

---

### Stage 4: Phasing, Estimation & Dependency Mapping
Next, we transform the specifications into a realistic delivery schedule using story pointing and Agile phasing.

```
┌────────────────────────────────────────────────────────────────────────┐
│                        3-PHASE DELIVERY ROADMAP                        │
├────────────────────┬────────────────────┬──────────────────────────────┤
│    PHASE 1: MVP    │ PHASE 2: AUTOMATION│ PHASE 3: ENTERPRISE SCALE    │
│  • PDF Ingestion   │  • Self-service    │  • Predictive Cashflow AI    │
│  • SAP Core Match  │    Dispute Portal  │  • Multi-ERP Federation      │
│  • Basic Tolerances│  • ERP Sync Webhook│  • Automated Fraud Anomaly   │
│  (Target: Sprints  │  (Target: Sprints  │  (Target: Sprints 5-6)       │
│   1 & 2 / 60 pts)  │   3 & 4 / 60 pts)  │                              │
└────────────────────┴────────────────────┴──────────────────────────────┘
```

#### Production Prompt 4: Agile Phasing & Story Pointing
```markdown
[USER PROMPT]
Act as Agile Delivery Lead. Take the user stories generated in Stage 2:
1. Sice the stories into three distinct delivery phases:
   - Phase 1: MVP (Core ingestion & matching)
   - Phase 2: Automation & Self-Service Dispute Workflow
   - Phase 3: Enterprise Hardening, Advanced Analytics & Scale
2. Assign Story Points using the Modified Fibonacci sequence (1, 2, 3, 5, 8, 13) with rationale for Complexity and Risk.
3. Identify Critical Path Dependencies (e.g. Which story blocks another).
4. Organize into a 3-sprint delivery roadmap assuming a velocity of 30 points per sprint.
```

---

### Stage 5: Sprint-Ready Backlog Generation & Tooling Export
The final prompt outputs a standard RFC-4180 CSV export ready for direct, zero-friction import into Jira Software, Azure DevOps Boards, or Linear.

#### Production Prompt 5: Backlog Exporter
```markdown
[USER PROMPT]
Export all stories into a production-grade CSV table formatted for Jira Software / Azure DevOps import.
Include columns:
- Issue Key, Issue Type, Summary, Description, Story Points, Priority, Epic Link, Sprint, Acceptance Criteria.
Ensure all commas and quotes inside text fields are properly escaped.
```

The resulting file can be downloaded directly: [Jira Sprint Backlog Sample (.csv)](../templates/Jira_Sprint_Backlog_Sample.csv).

---

## The Complete AI-Driven Development & Sprint Management Toolchain
To achieve end-to-end continuous delivery from PRD to production deployment, integrate these industry-standard tools:

```
[Antigravity AI / Claude] ──> [PRD & Story Export] ──> [Jira / Azure DevOps]
           │                                                    │
           ▼                                                    ▼
[Mermaid / PlantUML] ──> Architectural Specs ──> [Confluence / Notion Docs]
                                                                │
                                                                ▼
                                                     [GitHub / GitLab CI/CD]
                                                                │
                                                                ▼
                                                     [Postman / Swagger API]
```

| Lifecycle Phase | Recommended Tooling | Purpose & Value in Modern Sprint Delivery |
| :--- | :--- | :--- |
| **AI Requirements Orchestration** | Antigravity AI, Claude 3.5 Sonnet | Multi-turn prompt chaining, edge-case generation, INVEST decomposition, prompt-to-code bridging |
| **Backlog & Sprint Management** | Jira Software, Azure DevOps Boards, Linear | Sprint cadence, velocity burndown, Kanban boards, story point tracking, issue hierarchy |
| **Living Documentation & Wiki** | Confluence, Notion, GitBook | Centralized Single Source of Truth, PRD versioning, architectural decision records (ADRs) |
| **API Contract & Testing** | Postman, Swagger / OpenAPI | Contract testing, mock servers for frontend/backend parallel development |
| **Diagramming & Architecture** | Mermaid.js, PlantUML, Lucidchart | Code-as-documentation diagrams directly rendered in GitHub and Confluence |
| **Continuous Integration & Delivery** | GitHub Actions, GitLab CI, ArgoCD | Automated unit test execution, Gherkin cucumber verification, Kubernetes deployments |

---

## The 80/20 Rule of AI Requirements Engineering
While AI accelerates requirements drafting by 10x, human governance remains essential:
- **The AI's 80%:** Rapid drafting, syntax standardization, multi-scenario Gherkin variations, dependency brainstorming, CSV formatting.
- **The Human's Critical 20%:** Validating regulatory nuances, negotiating stakeholder politics, challenging corporate budget constraints, and verifying business reality.

---

### Supporting Assets & Downloads
- [Download Complete AI PRD Prompt Chains (.txt)](../templates/Antigravity_AI_PRD_Prompt_Chains.txt)
- [Download Jira Sprint Backlog Sample (.csv)](../templates/Jira_Sprint_Backlog_Sample.csv)
- [Download Requirements Traceability Matrix (.csv)](../templates/Requirements_Traceability_Matrix_RTM_Template.csv)
- [Download Enterprise BRD Template (.md)](../templates/BRD_Enterprise_Template.md)

