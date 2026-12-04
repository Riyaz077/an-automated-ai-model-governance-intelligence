# Automated AI Model Governance Intelligence

Enterprise AI Governance, Telemetry, Policy-as-Code, Custom Evaluation Sandbox, and Compliance Command Center.

## Features
- **Live Governance Telemetry & Automated Sweeps**: Real-time model health scoring, drift tracking, and automated policy evaluation across ML models and autonomous agents.
- **Custom Evaluation Sandbox**:
  1. **Register & Evaluate Custom Models**: Input custom model metrics (PSI drift, fairness parity gap, LLM hallucination rate) to evaluate against Policy-as-Code gates and add directly to the live registry and audit trail.
  2. **Upload CSV Evaluation Data**: Upload a `.csv` file (or load the included sample dataset in `sample-data/model_eval_sample.csv`) to automatically compute PSI drift, accuracy, and subgroup fairness disparity in the browser.
  3. **LLM Guardrail & PII Probe**: Test prompts and model outputs in real time for PII/PHI exposure (emails, SSNs, phone numbers, credit cards), unsafe policy terms, and citation grounding.
- **Interactive Model Governance Inspector**: Slide-over drawer displaying lineage, root-cause diagnostics, framework compliance checks (NIST AI RMF, ISO/IEC 42001, EU AI Act), and human-in-the-loop remediation triggers.
- **Policy-as-Code Release Gates & Audit Exports**: Toggleable compliance rules and one-click JSON/CSV audit pack downloads.

## Quick Start

```bash
npm install
npm run dev
```

---
Designed and Developed by **Mohamed Riyaz S**
