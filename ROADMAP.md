# Net-Script Cybersecurity Automation Platform — Master Roadmap & AI Guidance

This document serves as the primary technical roadmap and bootstrap guide for the **Net-Script** project. Whenever a new AI agent or session is initiated, they must read this file to understand the current sprint status, completed phases, and immediate next implementation milestones.

---

## 1. Project Identity & Architecture
*   **Branding:** **Net-Script** (Casing: `Net-Script` or `NetScript` / Subtitle: `CyberSecurity Automation Platform`).
*   **Backend:** Python 3.11 + Flask microframework + SQLAlchemy (PostgreSQL/SQLite) + Redis RQ background workers.
*   **Frontend:** React (Vite) + Vanilla CSS (Glassmorphism Dark Mode).
*   **Tenant Scoping:** Strictly isolated row-level multitenancy (`tenant_id`) enforced by SQLAlchemy compile listeners (`tenant_isolation.py`) and verified under Playwright browser suites.
*   **Licensing Gating:** Signed RSA-SHA256 licenses mapped against 8 functional token vocabularies (`path_finder`, `ai_assistant`, `auto_fix`...) enforcing device/node ingestion constraints.

---

## 2. Sprint Timeline & History

### Recent Completed Sprints
*   **Sprint 114 (Phase 16 — Operational Dashboard):** Implemented aggregators for 14 operational modules. Formulated the Operations Command Center V2 Dashboard rendering 13 integration widgets, 4 top-level KPIs, and feature-gate overlays.
*   **Sprint 115 (Phase 17 — Compliance Zoning Pre-Checks):** Formulated the source-to-destination Zoning Matrix with global IP LPM resolution, pre-flight gating in Change Management, and optimizer reporting.
*   **Sprint 116 (Phase 20.5 — GSP Verification & Hardening):** Hardened the GSP matrix matching logic (wildcard services, tenant null propagation), critical risk auto-approval blocking, and PathFinder warnings display.
*   **Sprint 117 (Phase 20.6 — GSP Remediation Wizard):** Implemented single-device remediation wizardry offering rule violation audits, change request triggers, and side-by-side CLI action proposals.
*   **Sprint 118 (Phase 20.7 — GSP Remediation Execution):** Wired approved GSP remediation change requests to live provisioning pushes (Cisco IOS ACL delete vs deny fallback, Palo Alto rule positioning, status transition verification).
*   **Sprint 119 (Phase 20.8 — Bulk GSP Enforcement Wizard):** Created the wave-based bulk GSP enforcement pipeline. Hardened FortiGate connector to map interface-to-zone structures.
*   **Sprint 120 (Phase 20.9 — GSP Settings UI Toggle):** Registered database-backed feature flags inside `SystemSettings` to toggling GSP Matrix checks, remediation wizards, and bulk rollouts dynamically without container restarts.

---

## 3. Current Status & Next Steps

We are currently at **Sprint 121 (Phase 20.10)**.

```mermaid
graph TD
    S120["Sprint 120: GSP Toggle (Completed)"] --> S121["Sprint 121: Optimizer ↔ GSP Integration (NEXT)"]
    S121 --> S122["Sprint 122: Multi-Host / CIDR CRE Input"]
    S122 --> S123["Sprint 123: Centralized License Verification Sync"]
```

### ⏭️ Sprint 121 — Phase 20.10: Policy Optimizer ↔ GSP Compliance Cross-Check
*   **Objective:** Integrate GSP compliance matrix violation results directly into the **Policy Optimizer** findings dashboard, exposing security rule gaps as high/critical optimization markers.
*   **Goals:**
    1.  Update the Policy Optimizer's audit run service to evaluate rules against GSP Zoning Policies.
    2.  Register a new finding type: `gsp_zoning_matrix_violation` (Severity: High/Critical depending on zone profile).
    3.  Expose GSP violations in the Optimizer UI views, allowing one-click redirection to the GSP Remediation Wizard.
*   **Expected Files Affected:**
    *   `backend/app/services/policy_optimization.py` (Scan logic integration)
    *   `backend/app/models/policy_optimization.py` (Finding definitions)
    *   `frontend/src/pages/PolicyOptimizer.jsx` (UI listing and redirect hooks)

### ⏭️ Sprint 122 — Phase 22: Multi-Host, Subnet, and IP Range CRE Input
*   **Objective:** Enhance the Connectivity Request Engine (CRE) input parser to accept compound coordinates (IP ranges, subnets, and comma-separated lists of host IPs) for source and destination fields.
*   **Goals:**
    1.  Expand the input validator schema to parse CIDR subnets, dash-separated ranges, and lists.
    2.  Extend `PathFinder.py` routing calculations to iterate or compute matrix-based paths for compound flows.
    3.  Generate consolidated rule provisions that group multiple target IPs into single vendor objects (e.g. Cisco object-groups, PAN address groups) during push execution.
*   **Expected Files Affected:**
    *   `backend/app/resources/connectivity_request.py` (Validators and endpoint parsing)
    *   `backend/app/services/connectivity_workflow_service.py` (Pathfinding iteration changes)
    *   `frontend/src/pages/ConnectivityRequest.jsx` (Forms validation)

### ⏭️ Sprint 123 — Infrastructure: Centralized Licensing Active-Callback Auto-Sync
*   **Objective:** Integrate automated online activation and licensing sync capabilities between the Automation Platform and the **Central Licensing Portal** (`net-script license portal`).
*   **Goals:**
    1.  Implement an "Activate Online" modal in Settings, accepting a Customer Token.
    2.  Write a scheduler job that polls the licensing portal endpoint (`POST /api/v1/license/activate`) to fetch and apply signed `license.json` payloads upon renewal.
    3.  Fails back gracefully to the current manual upload / air-gapped file injection when internet access is unavailable.
*   **Expected Files Affected:**
    *   `backend/app/services/license_verification_service.py` (API activation routines)
    *   `frontend/src/pages/Settings.jsx` (Activation form controls)

---

## 4. Operational AI Guardrails (Every Session)

When coding or researching in the Net-Script repository, adhere strictly to these rules:
1.  **Do Not Bypasses Feature Flags:** New capabilities must be gated under flags inside [feature_flags.py](file:///c:/Users/pc/Documents/winsurf%20projects/Net-Script%20CyberSecurity%20Automation%20Platform/backend/app/config/feature_flags.py) and registered in `SystemSettings` models.
2.  **Observe Tenant Context:** Queries must use SQLAlchemy session wrappers to avoid leaking cross-tenant configurations. Check `tenant_isolation.py` compliance.
3.  **Preserve Dry-Run Previews:** Provisioning changes (pushing configs to firewalls/routers) must support dry-run generation so operators can inspect raw CLI/REST commands before applying.
4.  **Backend Pytest Execution:** Run all backend test cases after changes using:
    `cd backend && .\venv\Scripts\pytest app/tests/ -v`
5.  **Frontend Vitest Execution:** Validate components using:
    `cd frontend && npm run test:run`
