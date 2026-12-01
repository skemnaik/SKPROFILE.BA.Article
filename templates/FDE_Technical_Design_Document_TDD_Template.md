# Forward Deployed Engineer (FDE) Technical Design Document (TDD) Template

**Document Reference:** TDD-FDE-2026-901  
**Project:** Enterprise GenAI Assistant & Knowledge Retrieval Platform  
**Author:** Suresh Kemnaik, Forward Deployed Solutions Architect  
**Review Status:** Approved by Enterprise SecOps & Infrastructure Board  
**Target Deployment:** Hybrid Cloud / Air-Gapped Kubernetes (EKS / OpenShift)  

---

## 1. Executive Problem Statement & Value Proposition
- **Customer Reality:** Global tier-1 enterprise maintains 10M+ unstructured operational PDFs, SharePoint repos, and SAP CRM customer logs. Field teams lose 2.5 hours daily searching disparate silos.
- **Solution:** Secure, air-gapped Retrieval-Augmented Generation (RAG) assistant with fine-grained RBAC filtering, sub-second vector search, and direct tool calling into CRM/ERP.
- **Success Criteria:** 90% grounded response accuracy, < 1.5s latency, zero data exfiltration across permission tiers.

---

## 2. End-to-End System Architecture
```
[Enterprise Data Sources] (PDF, SharePoint, SAP, Oracle)
           │
           ▼
[Secure Ingestion Worker] (Apache Tika OCR, Unstructured.io, Semantic Chunking)
           │
           ▼
[Embedding & Vector Store] (BGE-Large / text-embedding-3, Milvus / pgvector with RBAC Tags)
           │
           ▼
[Hybrid Search & Re-ranker] (Dense Vector + BM25 Sparse Search + Cohere Re-rank)
           │
           ▼
[Stateful Agent Orchestrator] (LangGraph / Python State Machine, Guardrails, Tool Calling)
           │
           ▼
[LLM Inference Gateway] (Self-hosted vLLM Llama-3-70B / Private Azure OpenAI)
           │
           ▼
[Enterprise Client Layer] (Web UI, MS Teams Bot, Slack App, REST API)
```

---

## 3. Data Plumbing & Integration Specifications
### 3.1 Ingestion & Chunking Policy
- **Chunk Size:** 512 tokens with 64-token sliding window overlap.
- **Metadata Enriched:** Document ID, Department Code, Security Classification Level (Confidential / Public / Restricted), Last Modified Timestamp.
- **Deduplication:** SHA-256 hash comparison prior to vectorization.

### 3.2 Access Control & Authorization (ABAC / RBAC)
- All vector queries must pass user identity token (JWT/OAuth2).
- Vector filter query injects: `filter = {"allowed_groups": {"$in": user.jwt.groups}}`.
- Hard guarantee: Users never receive vector similarity results from documents they cannot view in source systems.

---

## 4. Deployment Constraints & Infrastructure as Code (IaC)
- **Containerization:** Docker multi-stage builds, non-root user execution, Distroless base image.
- **Orchestration:** Kubernetes Helm chart with Horizontal Pod Autoscaler (HPA: 2 to 12 replicas based on GPU utilization).
- **Secrets Management:** HashiCorp Vault sidecar injector (no plain-text tokens in environment variables).
- **Network Boundaries:** Private subnet only; egress restricted via AWS Network Firewall to approved endpoints.

---

## 5. Model Evaluation, Reliability & Guardrails
- **Evaluation Framework:** DeepEval / Promptfoo running continuous test suite (150 gold-standard enterprise queries).
- **Metrics Tracked:**
  - Context Relevancy: > 0.85
  - Faithfulness / Groundedness: > 0.95
  - Hallucination Rate: < 1.5%
- **Input/Output Guardrails:** NeMo Guardrails blocking PII leakage, prompt injection attacks, and toxic outputs.

---

## 6. Post-Go-Live Observability & Runbook
- **Telemetry Stack:** OpenTelemetry traces exported to Grafana / Prometheus / Datadog.
- **Key Alerts:**
  - P99 latency > 2,500ms for 3 consecutive minutes.
  - LLM token error rate > 0.5%.
  - Guardrail rejection spike > 5% of traffic.
- **On-Call Triage:** Automated fallback to cached responses and secondary LLM provider.

