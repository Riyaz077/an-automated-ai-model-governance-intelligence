# Automated AI Model Governance Intelligence

> **Continuous Telemetry, Drift & Fairness Intelligence, Policy-as-Code Enforcement, Custom Evaluation Sandbox, and Immutable Audit Assurance for Enterprise ML & Agentic AI.**

![React](https://img.shields.io/badge/React-18.3.1-61DAFB?logo=react&logoColor=020617)
![Vite](https://img.shields.io/badge/Vite-6.0.3-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.16-06B6D4?logo=tailwindcss&logoColor=white)
![Lucide Icons](https://img.shields.io/badge/Icons-Lucide_React-F59E0B)
![Status](https://img.shields.io/badge/Status-Interactive_Prototype-10B981)

---

## Table of Contents

- [Overview](#overview)
- [Core Capabilities](#core-capabilities)
- [Dashboard Modules & Workflows](#dashboard-modules--workflows)
- [Custom Evaluation Sandbox (Self-Testing)](#custom-evaluation-sandbox-self-testing)
- [Governance Frameworks & Policy Alignment](#governance-frameworks--policy-alignment)
- [Project Structure](#project-structure)
- [Getting Started Locally](#getting-started-locally)
- [Current Scope & Roadmap](#current-scope--roadmap)
- [Author](#author)

---

## Overview

Modern AI systems span traditional tabular/graph/time-series ML models as well as LLM-powered copilots and autonomous agents. Relying on static checklists or disconnected monitoring alerts creates blind spots around **data/concept drift**, **subgroup fairness disparities**, **ungrounded agent outputs**, **PII leakage**, and **audit readiness**.

**Automated AI Model Governance Intelligence** provides a unified command center that brings together:
1. **Live Fleet Health & Risk Scoring** across ML models and autonomous agents.
2. **Real-Time Threshold Simulation & Drift/Fairness Telemetry** with instant gate recalculation.
3. **Policy-as-Code Release Gates** with toggleable compliance rules and audit logging.
4. **A Custom Evaluation Sandbox** so users can register custom models, upload `.csv` prediction/score datasets for browser-side PSI & parity computation, and test prompts/responses against PII & grounding guardrails.
5. **Immutable Audit Trails & Exportable Compliance Packs** in JSON and CSV formats.

---

## Core Capabilities

* **Unified Model & Agent Inventory:** Tracks model/agent IDs, architecture types (`Tabular ML`, `Agentic LLM`, `Graph Neural Net`, `Multimodal LLM`, `Time-Series Transformer`), domains, owners, EU AI Act risk tiers, health indices, and evaluation timestamps.
* **Automated Fleet Scans:** Triggers simulated full-fleet governance sweeps that refresh health scores and drift metrics while appending verifiable entries to the audit ledger.
* **Interactive Root-Cause & Lineage Inspector:** Slide-over drawer surfacing automated root-cause narratives, training/RAG/stream lineage, framework policy pass/breach checklists, and human-in-the-loop actions (**Trigger Retrain / Rollback** and **Approve / Override Gate**).
* **Dynamic Policy Sensitivity Tuning:** Real-time sliders for **Max Feature Drift (PSI)**, **Max Fairness Parity Gap**, and **Max LLM Ungrounded Rate (%)** that immediately re-evaluate fleet compliance status.
* **Self-Service Custom Evaluation Sandbox:** Supports custom model registration, `.csv` statistical evaluation, and live LLM guardrail/PII probing with zero backend required.
* **Audit-Ready Evidence Exports:** One-click **JSON Pack** and **CSV Report** exports capturing thresholds, KPI summaries, model evaluations, policies, and ledger hashes.

---

## Dashboard Modules & Workflows

| Module / Tab | Primary Purpose | Key Interactive Controls |
| :--- | :--- | :--- |
| **Governance Overview** | High-level executive KPIs and searchable/filterable asset registry | Search bar, `All` / `Needs Attention` / `Compliant` filters, row-click Slide-Over Inspector |
| **Custom Evaluation Sandbox** | User self-testing for custom models, CSV datasets, and LLM prompts/outputs | Custom Model form, `.CSV` uploader + sample loader, LLM Guardrail & PII probe |
| **Drift & Bias Intelligence** | Threshold tuning and 7-day rolling drift/grounding trajectory | PSI slider (`0.05–0.35`), Fairness Gap slider (`0.02–0.15`), Hallucination slider (`0.5%–6.0%`) |
| **Policy & Compliance Gates** | Declarative Policy-as-Code rules and enforcement modes | Rule enable/disable toggles with automatic audit trail recording |
| **Audit Trails & Reports** | Chronological governance event ledger with SHA-style ledger hashes | `Export JSON Pack` and `Export CSV Report` buttons |

---

## Custom Evaluation Sandbox (Self-Testing)

The **Custom Evaluation Sandbox** tab (`Test Your Model`) lets users test their own scenarios directly in the browser:

### 1. Register & Evaluate Custom Model
* Enter a custom model or agent name, architecture type, domain, and EU AI Act risk tier.
* Provide **Drift PSI**, **Fairness Gap**, and optional **Hallucination %**.
* The engine computes a health score, checks active thresholds, assigns a gate status (`Compliant`, `Review Required`, or `Gate Blocked`), adds the asset to the **Governance Registry**, and records an audit event.

### 2. CSV Prediction & Drift Analyzer
* Upload a `.csv` file (or load the built-in `sample-data/model_eval_sample.csv`) containing `baseline_score` and `current_score` columns, plus optional `group` (or `segment`/`gender`), `actual` (or `label`/`y_true`), and `predicted` (or `y_pred`) columns.
* Computes **5-bin Population Stability Index (PSI)**, **subgroup demographic parity gap**, **subgroup positive prediction rates**, and **classification accuracy** client-side, with one-click push to the registry.

### 3. Interactive LLM Guardrail, PII Leakage & Grounding Probe
* Supply a **Grounding Reference Policy**, **User Prompt Input**, and **Candidate Model Output**.
* Checks for PII patterns (SSNs, emails, phone numbers), token overlap against reference policy context, and policy-override phrasing, logging the result to the audit trail.

---

## Governance Frameworks & Policy Alignment

The sample policies, gate expressions, and inspector checklists in this dashboard reference concepts from established AI governance and risk management standards—such as **NIST AI RMF**, **ISO/IEC 42001**, and the **EU AI Act**—for demonstration and workflow modeling purposes. They do **not** constitute legal advice or formal regulatory certification.

---

## Project Structure

```text
automated-ai-model-governance-intelligence/
├── index.html                      # Entry HTML with built-in SVG data-URI favicon
├── package.json                    # Dependencies (React, Vite, Tailwind CSS, Lucide)
├── postcss.config.js               # PostCSS configuration for Tailwind
├── tailwind.config.js              # Tailwind theme & font configuration
├── vite.config.js                  # Vite bundler configuration
├── README.md                       # Project documentation
├── sample-data/
│   └── model_eval_sample.csv       # Sample CSV for testing drift & subgroup parity
└── src/
    ├── App.jsx                     # Main governance dashboard & sandbox application
    ├── index.css                   # Tailwind imports & custom scrollbar styles
    └── main.jsx                    # React root entry point
