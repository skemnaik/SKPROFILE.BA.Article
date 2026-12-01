# Enterprise Business Requirements Document (BRD) Template

**Document Identifier:** BRD-ENT-2026-001  
**Project Title:** Global Core Claims Modernization & Self-Service Portal  
**Document Author:** Suresh Kemnaik, Lead Business Analyst  
**Version:** 1.0.0 | Status: Baselined for Development  
**Date of Publish:** October 2024 / November 2026  

---

## 1. Executive Summary & Strategic Objectives
### 1.1 Business Context
The enterprise currently processes insurance claims via semi-manual email and paper forms, leading to an average adjudication lead time of 14 days and operational costs exceeding £42 per claim.

### 1.2 Strategic Objectives & Target KPIs
- **Reduce Cycle Time:** Cut end-to-end claim turnaround time from 14 days to under 48 hours (65% reduction).
- **Lower Operating Costs:** Decrease cost per claim handling by 40% in Year 1.
- **Improve Customer CSAT:** Boost customer Net Promoter Score (NPS) from +18 to +55.
- **Regulatory Compliance:** Maintain 100% audit compliance under FCA / PRA guidelines.

---

## 2. Project Scope & Boundary Definition
### 2.1 In-Scope Deliverables
1. Responsive Self-Service Web & Mobile Portal for policyholders.
2. Automated Document Ingestion & Anti-Virus / Malware Validation pipeline.
3. Real-Time RESTful integration with Core Claims Engine (Guidewire / SAP).
4. Automated SMS & Multi-lingual Email Notification Service.
5. Role-Based Access Control (RBAC) Admin Console for Tier 1 Claims Adjusters.

### 2.2 Explicitly Out-of-Scope (To Prevent Scope Creep)
1. Automated AI liability adjudication for complex bodily injury claims (> £100,000) — retained in manual underwriting queue.
2. Direct cryptocurrency or international cross-border FX payouts (domestic GBP / EUR / USD only).
3. Legacy mainframe AS400 screen redesign (data exchanged strictly via mediation API layer).

---

## 3. Stakeholder Alignment & RACI Matrix
| Stakeholder Role | Name / Group | Responsibilities | RACI |
| :--- | :--- | :--- | :--- |
| **Executive Sponsor** | VP Claims Operations | Strategic budget, project authorization, final business sign-off | Accountable (A) |
| **Lead Business Analyst** | Suresh Kemnaik | Requirements elicitation, BRD authoring, RTM maintenance, UAT coordination | Responsible (R) |
| **Lead Solution Architect** | Enterprise Architecture Team | High-level architecture, security gates, integration contracts | Consulted (C) |
| **Engineering Lead** | Full-Stack & Integration Squad | Sprint execution, technical implementation, unit & SIT testing | Responsible (R) |
| **Compliance Officer** | Legal & Risk Directorate | GDPR, FCA compliance, data retention policy sign-off | Consulted (C) |
| **End Users / Policyholders** | Customer Advocacy Panel | User feedback, usability testing, beta trial group | Informed (I) |

---

## 4. Constraints, Assumptions & Dependencies (CAD Framework)
### 4.1 Constraints
- **Regulatory:** Must adhere to GDPR Article 17 (Right to Erasure) and FCA claims handling auditability.
- **Technology:** Must deploy into existing corporate Kubernetes cluster on private AWS VPC.
- **Budget / Timeline:** Fixed 4-month MVP delivery window before regulatory renewal audit.

### 4.2 Assumptions
- Enterprise Single Sign-On (Azure AD B2C) service will be provisioned by corporate identity team prior to Sprint 2.
- Core Claims Engine API sandbox will support 100 requests/sec peak test throughput.

### 4.3 Dependencies
- Completion of Enterprise API Gateway firewall whitelisting by Corporate SecOps.
- Third-party OCR / Document Verification API licensing sign-off.

---

## 5. Functional Requirements Taxonomy
| Req ID | Requirement Statement | Priority (MoSCoW) | Acceptance Criteria Reference |
| :--- | :--- | :--- | :--- |
| **FR-01** | The system must allow authenticated policyholders to initiate a claim against any policy marked 'Active'. | Must Have | AC-101.1 |
| **FR-02** | The system must validate all file attachments against known MIME types and reject files > 10MB. | Must Have | AC-103.1, AC-104.1 |
| **FR-03** | The system must assign a cryptographically secure 12-character alphanumeric Claim ID upon successful submission. | Must Have | AC-105.1 |
| **FR-04** | The system should provide an interactive timeline showing current review stage to the policyholder. | Should Have | AC-106.1 |
| **FR-05** | The system could suggest nearby preferred repair garages based on policyholder geolocation. | Could Have | AC-107.1 |

---

## 6. Non-Functional Requirements (NFRs)
- **Performance:** System response time < 2.0 seconds at p95 for all customer-facing page requests under 1,000 concurrent active users.
- **Availability:** 99.95% uptime during business hours; planned maintenance limited to off-peak Sunday 02:00–04:00 GMT.
- **Security:** AES-256 encryption at rest; TLS 1.3 in transit; Mandatory Multi-Factor Authentication (MFA) for administrative roles.
- **Disaster Recovery:** Recovery Point Objective (RPO) < 15 minutes; Recovery Time Objective (RTO) < 2 hours.

---

## 7. Use Case Specification
### Use Case UC-01: Submit Digital Insurance Claim
- **Primary Actor:** Authenticated Policyholder.
- **Preconditions:** Customer is logged in with active policy having no outstanding suspension.
- **Trigger:** Customer selects "File a New Claim" from dashboard.
- **Main Success Scenario:**
  1. System displays active policies.
  2. Customer selects target policy and incident date.
  3. Customer inputs description, damage details, and third-party details.
  4. Customer uploads supporting photos/police report.
  5. System validates documents and creates draft claim.
  6. Customer reviews summary and clicks "Submit Claim".
  7. System generates Claim ID `CLM-2026-XXXXX`, publishes event to Kafka, and displays confirmation screen.
  8. System sends instant SMS and email confirmation with reference number.
- **Alternate Flows:**
  - *4a. Unsupported file format:* System displays red toast notification indicating permitted formats (.pdf, .jpg, .png).
  - *6a. Network failure during submission:* System auto-saves draft in local storage and prompts user to retry without loss of entered data.

---

## 8. Review, Sign-Off & Stage-Gate Governance
| Gate | Reviewer Group | Focus Area | Approval Status |
| :--- | :--- | :--- | :--- |
| **Gate 1: Peer BA Review** | Senior BA Practice Lead | Completeness, INVEST story readiness, absence of ambiguity | Approved |
| **Gate 2: Architecture Review** | Enterprise Architecture Board | Security, NFR feasibility, API standards compliance | Approved |
| **Gate 3: Business Sign-Off** | Head of Claims Operations | Business value alignment, scope containment, ROI | Approved |

