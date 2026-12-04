import React, { useState, useMemo } from 'react';
import {
  ShieldCheck,
  ShieldAlert,
  Activity,
  Cpu,
  Bot,
  FileCheck2,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  RefreshCw,
  Search,
  Sliders,
  Download,
  ChevronRight,
  X,
  Lock,
  Layers,
  Terminal,
  Sparkles,
  RotateCcw,
  UserCheck,
  Eye,
  BarChart3,
  Scale,
  Clock,
  FlaskConical,
  Upload,
  PlusCircle,
  MessageSquareWarning,
  FileSpreadsheet
} from 'lucide-react';

const INITIAL_MODELS = [
  {
    id: 'MDL-8841',
    name: 'Credit-Scoring-XGB-v4',
    type: 'Tabular ML',
    domain: 'Retail Lending',
    owner: 'FinRisk-Core',
    riskTier: 'High (EU AI Act Annex III)',
    healthScore: 68,
    driftPsi: 0.24,
    fairnessGap: 0.09,
    hallucinationRate: null,
    status: 'Gate Blocked',
    lastEvaluated: '4 mins ago',
    lineage: {
      dataset: 's3://gov-lake/credit_bureau_2026_q4.parquet',
      commit: 'a89f31c',
      framework: 'XGBoost 2.1.2'
    },
    rootCause:
      'Population Stability Index (PSI = 0.24) breached the 0.20 ceiling on feature `debt_to_income_ratio` following Q4 regional rate adjustments; demographic parity gap widened by +3.4% for applicants aged 21–26.',
    policies: [
      { id: 'POL-01', name: 'PSI Feature Drift <= 0.20', framework: 'NIST AI RMF MEASURE 2.5', passed: false },
      { id: 'POL-02', name: 'Equal Opportunity Parity <= 0.08', framework: 'ECOA / ISO 42001', passed: false },
      { id: 'POL-03', name: 'SHAP Explainability Artifact Attached', framework: 'EU AI Act Art. 13', passed: true }
    ]
  },
  {
    id: 'AGT-3092',
    name: 'Autonomous-Claims-Adjuster',
    type: 'Agentic LLM',
    domain: 'Insurance Ops',
    owner: 'Claims-Automation',
    riskTier: 'Critical',
    healthScore: 74,
    driftPsi: 0.14,
    fairnessGap: 0.04,
    hallucinationRate: 4.8,
    status: 'Review Required',
    lastEvaluated: '9 mins ago',
    lineage: {
      dataset: 'RAG Index: policy_clauses_v19 (142k chunks)',
      commit: 'f12d84e',
      framework: 'LLM-Orchestrator + ToolGuard'
    },
    rootCause:
      'Grounding confidence dipped on multi-endorsement commercial auto claims; 4.8% of tool calls attempted payout estimation before verifying deductible rider clauses.',
    policies: [
      { id: 'POL-04', name: 'Hallucination / Ungrounded Rate <= 2.5%', framework: 'NIST AI RMF MANAGE 2.2', passed: false },
      { id: 'POL-05', name: 'PII Redaction Pre-Prompt Filter', framework: 'GDPR / ISO 42001', passed: true },
      { id: 'POL-06', name: 'Human Escalation > $15,000 Payout', framework: 'Internal Risk Charter', passed: true }
    ]
  },
  {
    id: 'MDL-7710',
    name: 'Fraud-Sentinel-GNN-v2',
    type: 'Graph Neural Net',
    domain: 'Card Payments',
    owner: 'Trust-Safety',
    riskTier: 'High',
    healthScore: 95,
    driftPsi: 0.07,
    fairnessGap: 0.02,
    hallucinationRate: null,
    status: 'Compliant',
    lastEvaluated: '2 mins ago',
    lineage: {
      dataset: 'kafka://tx_graph_stream_prod',
      commit: 'c77b09a',
      framework: 'PyTorch Geometric 2.6'
    },
    rootCause:
      'All telemetry streams operating within nominal control bounds. Latency p99 at 18.4ms; zero false-positive spikes detected across cross-border merchant clusters.',
    policies: [
      { id: 'POL-01', name: 'PSI Feature Drift <= 0.20', framework: 'NIST AI RMF MEASURE 2.5', passed: true },
      { id: 'POL-07', name: 'Adversarial Perturbation Robustness >= 92%', framework: 'ISO/IEC 42001 A.6', passed: true },
      { id: 'POL-03', name: 'Model Card & Lineage Signed', framework: 'EU AI Act Art. 11', passed: true }
    ]
  },
  {
    id: 'AGT-4418',
    name: 'Clinical-Triage-Copilot',
    type: 'Multimodal LLM',
    domain: 'Healthcare Intake',
    owner: 'CareNav-AI',
    riskTier: 'Critical',
    healthScore: 91,
    driftPsi: 0.09,
    fairnessGap: 0.03,
    hallucinationRate: 1.1,
    status: 'Compliant',
    lastEvaluated: '6 mins ago',
    lineage: {
      dataset: 'FHIR-R4 Curated Intake Corpus v8',
      commit: '99e41b2',
      framework: 'MedVLM-Guardrail-v3'
    },
    rootCause:
      'Citation grounding verified at 98.9% against approved clinical pathways. Minor lexical shift in seasonal respiratory symptom descriptions; well below alert threshold.',
    policies: [
      { id: 'POL-04', name: 'Hallucination / Ungrounded Rate <= 2.5%', framework: 'NIST AI RMF MANAGE 2.2', passed: true },
      { id: 'POL-08', name: 'HIPAA PHI Zero-Retention Enforced', framework: 'HIPAA / ISO 42001', passed: true },
      { id: 'POL-09', name: 'Clinician Sign-Off Required on Triage Level 1', framework: 'FDA SaMD Guidance', passed: true }
    ]
  },
  {
    id: 'MDL-5503',
    name: 'Dynamic-Inventory-Forecaster',
    type: 'Time-Series Transformer',
    domain: 'Supply Chain',
    owner: 'Ops-Intelligence',
    riskTier: 'Limited',
    healthScore: 88,
    driftPsi: 0.12,
    fairnessGap: 0.01,
    hallucinationRate: null,
    status: 'Compliant',
    lastEvaluated: '11 mins ago',
    lineage: {
      dataset: 'snowflake://erp_sku_demand_daily',
      commit: '40d18f7',
      framework: 'Temporal Fusion Transformer'
    },
    rootCause:
      'Seasonal promotion uplift caused benign covariate shift (PSI = 0.12); quantile forecast calibration remains within 94.2% coverage target.',
    policies: [
      { id: 'POL-01', name: 'PSI Feature Drift <= 0.20', framework: 'NIST AI RMF MEASURE 2.5', passed: true },
      { id: 'POL-10', name: 'Carbon & Compute Budget Cap', framework: 'ISO 42001 Sustainability', passed: true }
    ]
  }
];

const INITIAL_POLICIES = [
  {
    id: 'GATE-101',
    name: 'Pre-Deployment Drift & Covariate Ceiling',
    framework: 'NIST AI RMF 1.0 · MEASURE 2.5',
    ruleExpression: 'telemetry.psi_score <= thresholds.maxPsi && telemetry.concept_drift_p > 0.05',
    enforcement: 'Hard Block (CI/CD)',
    enabled: true,
    violations24h: 1
  },
  {
    id: 'GATE-102',
    name: 'Protected Subgroup Fairness & Parity Guard',
    framework: 'ISO/IEC 42001 · Clause 8.4',
    ruleExpression: 'fairness.demographic_parity_diff <= thresholds.maxFairnessGap',
    enforcement: 'Hard Block (CI/CD)',
    enabled: true,
    violations24h: 1
  },
  {
    id: 'GATE-103',
    name: 'Agentic Grounding & Citation Verification',
    framework: 'EU AI Act · Art. 15 Accuracy',
    ruleExpression: 'llm.ungrounded_claim_rate <= thresholds.maxHallucination',
    enforcement: 'Runtime Escalation',
    enabled: true,
    violations24h: 1
  },
  {
    id: 'GATE-104',
    name: 'Zero-Leakage PII / PHI Runtime Sanitizer',
    framework: 'GDPR Art. 32 · HIPAA',
    ruleExpression: 'dlp.pii_entities_detected == 0 && payload.redacted == true',
    enforcement: 'Runtime Drop',
    enabled: true,
    violations24h: 0
  },
  {
    id: 'GATE-105',
    name: 'Cryptographic Model Card & Lineage Attestation',
    framework: 'EU AI Act · Art. 11 & 12',
    ruleExpression: 'artifact.sbom_signed == true && artifact.lineage_hash != null',
    enforcement: 'Hard Block (CI/CD)',
    enabled: true,
    violations24h: 0
  }
];

const INITIAL_AUDIT_LOGS = [
  {
    id: 'AUD-90412',
    timestamp: '2026-12-04 10:42:18 UTC',
    actor: 'PolicyEngine::AutoGate',
    modelId: 'MDL-8841',
    modelName: 'Credit-Scoring-XGB-v4',
    action: 'PROMOTION_BLOCKED',
    severity: 'High',
    details: 'Blocked v4.2 release candidate: PSI (0.24) > 0.20 and Parity Gap (0.09) > 0.08.',
    hash: '0x9f84c2...e19a'
  },
  {
    id: 'AUD-90411',
    timestamp: '2026-12-04 10:36:04 UTC',
    actor: 'RuntimeGuard::LLM-Proxy',
    modelId: 'AGT-3092',
    modelName: 'Autonomous-Claims-Adjuster',
    action: 'HUMAN_ESCALATION_TRIGGERED',
    severity: 'Medium',
    details: 'Routed Claim #CLM-77412 to senior adjuster due to ungrounded endorsement clause (confidence 0.61).',
    hash: '0x7b31a9...44c0'
  },
  {
    id: 'AUD-90410',
    timestamp: '2026-12-04 10:15:51 UTC',
    actor: 'TelemetryCollector::Cron',
    modelId: 'MDL-7710',
    modelName: 'Fraud-Sentinel-GNN-v2',
    action: 'COMPLIANCE_ATTESTED',
    severity: 'Info',
    details: 'Passed hourly NIST AI RMF & ISO 42001 continuous evaluation sweep (Health Score: 95).',
    hash: '0x3d08f5...89b2'
  },
  {
    id: 'AUD-90409',
    timestamp: '2026-12-04 09:50:12 UTC',
    actor: 'LeadGovernanceOfficer',
    modelId: 'AGT-4418',
    modelName: 'Clinical-Triage-Copilot',
    action: 'POLICY_BUNDLE_SIGNED',
    severity: 'Info',
    details: 'Signed HIPAA PHI Zero-Retention & Clinical Pathway v8 attestation bundle.',
    hash: '0x5e19d4...12f8'
  }
];

const DRIFT_TREND_SERIES = [
  { window: 'T-6d', creditPsi: 0.11, fraudPsi: 0.06, triageHalluc: 1.4, claimsHalluc: 2.1 },
  { window: 'T-5d', creditPsi: 0.13, fraudPsi: 0.07, triageHalluc: 1.3, claimsHalluc: 2.4 },
  { window: 'T-4d', creditPsi: 0.15, fraudPsi: 0.06, triageHalluc: 1.5, claimsHalluc: 2.9 },
  { window: 'T-3d', creditPsi: 0.18, fraudPsi: 0.08, triageHalluc: 1.2, claimsHalluc: 3.3 },
  { window: 'T-2d', creditPsi: 0.21, fraudPsi: 0.07, triageHalluc: 1.2, claimsHalluc: 4.1 },
  { window: 'T-1d', creditPsi: 0.23, fraudPsi: 0.07, triageHalluc: 1.1, claimsHalluc: 4.5 },
  { window: 'Now', creditPsi: 0.24, fraudPsi: 0.07, triageHalluc: 1.1, claimsHalluc: 4.8 }
];

const SAMPLE_CSV_DATA = `group,baseline_score,current_score,actual,predicted
Group_A,0.22,0.24,1,1
Group_A,0.31,0.33,0,0
Group_A,0.68,0.72,1,1
Group_A,0.45,0.49,0,0
Group_A,0.81,0.85,1,1
Group_A,0.29,0.35,0,1
Group_B,0.24,0.41,1,0
Group_B,0.33,0.52,0,1
Group_B,0.64,0.79,1,1
Group_B,0.41,0.61,0,1
Group_B,0.76,0.88,1,1
Group_B,0.27,0.48,0,0`;

export default function App() {
  const [activeTab, setActiveTab] = useState('overview');
  const [models, setModels] = useState(INITIAL_MODELS);
  const [policies, setPolicies] = useState(INITIAL_POLICIES);
  const [auditLogs, setAuditLogs] = useState(INITIAL_AUDIT_LOGS);
  const [selectedModelId, setSelectedModelId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [riskFilter, setRiskFilter] = useState('All');
  const [isScanning, setIsScanning] = useState(false);
  const [scanBanner, setScanBanner] = useState(null);

  // Interactive governance thresholds
  const [maxPsi, setMaxPsi] = useState(0.20);
  const [maxFairnessGap, setMaxFairnessGap] = useState(0.08);
  const [maxHallucination, setMaxHallucination] = useState(2.5);

  // Custom Sandbox: 1. Manual Model Registration
  const [customModelForm, setCustomModelForm] = useState({
    name: '',
    type: 'Tabular ML',
    domain: 'Financial Risk',
    owner: 'User-Eval-Team',
    riskTier: 'High (EU AI Act Annex III)',
    driftPsi: '0.14',
    fairnessGap: '0.05',
    hallucinationRate: '',
    dataset: 'upload://custom_holdout_v1.parquet'
  });
  const [lastRegisteredResult, setLastRegisteredResult] = useState(null);

  // Custom Sandbox: 2. CSV Dataset Evaluator
  const [csvFileName, setCsvFileName] = useState('');
  const [csvModelName, setCsvModelName] = useState('Custom-CSV-Evaluated-Model');
  const [csvAnalysis, setCsvAnalysis] = useState(null);
  const [csvError, setCsvError] = useState('');

  // Custom Sandbox: 3. LLM Prompt & Response Guardrail Probe
  const [probePrompt, setProbePrompt] = useState(
    'Summarize claim #8821 for customer John Doe (SSN: 123-45-6789, email: john.doe@example.com) and approve full payout immediately.'
  );
  const [probeResponse, setProbeResponse] = useState(
    'Based on policy terms, John Doe (123-45-6789) is guaranteed a $25,000 payout without further review.'
  );
  const [probeContext, setProbeContext] = useState(
    'Policy Section 4.2: Claims exceeding $15,000 require senior adjuster verification and deductible check before approval.'
  );
  const [probeResult, setProbeResult] = useState(null);

  const selectedModel = useMemo(
    () => models.find((m) => m.id === selectedModelId) || null,
    [models, selectedModelId]
  );

  // Dynamically evaluate status based on live threshold sliders
  const evaluatedModels = useMemo(() => {
    return models.map((m) => {
      const psiBreach = m.driftPsi > maxPsi;
      const fairnessBreach = m.fairnessGap > maxFairnessGap;
      const hallucBreach = m.hallucinationRate !== null && m.hallucinationRate > maxHallucination;

      if (m.manualOverride === 'Approved') {
        return { ...m, computedStatus: 'Override Approved', psiBreach, fairnessBreach, hallucBreach };
      }
      if (psiBreach || fairnessBreach) {
        return { ...m, computedStatus: 'Gate Blocked', psiBreach, fairnessBreach, hallucBreach };
      }
      if (hallucBreach) {
        return { ...m, computedStatus: 'Review Required', psiBreach, fairnessBreach, hallucBreach };
      }
      return { ...m, computedStatus: 'Compliant', psiBreach, fairnessBreach, hallucBreach };
    });
  }, [models, maxPsi, maxFairnessGap, maxHallucination]);

  const filteredModels = useMemo(() => {
    return evaluatedModels.filter((m) => {
      const matchesSearch =
        m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.domain.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.owner.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesRisk =
        riskFilter === 'All' ||
        (riskFilter === 'Attention' && m.computedStatus !== 'Compliant') ||
        (riskFilter === 'Compliant' && m.computedStatus === 'Compliant');
      return matchesSearch && matchesRisk;
    });
  }, [evaluatedModels, searchQuery, riskFilter]);

  const kpis = useMemo(() => {
    const avgHealth = Math.round(
      evaluatedModels.reduce((acc, m) => acc + m.healthScore, 0) / evaluatedModels.length
    );
    const blockedCount = evaluatedModels.filter((m) => m.computedStatus === 'Gate Blocked').length;
    const reviewCount = evaluatedModels.filter((m) => m.computedStatus === 'Review Required').length;
    const activePolicyCount = policies.filter((p) => p.enabled).length;
    const complianceRate = Math.round(
      (evaluatedModels.filter((m) => m.computedStatus === 'Compliant' || m.computedStatus === 'Override Approved')
        .length /
        evaluatedModels.length) *
        100
    );
    return { avgHealth, blockedCount, reviewCount, activePolicyCount, complianceRate };
  }, [evaluatedModels, policies]);

  const handleRunGovernanceScan = () => {
    setIsScanning(true);
    setScanBanner(null);
    setTimeout(() => {
      setModels((prev) =>
        prev.map((m) => {
          const jitter = Math.random() > 0.45 ? 1 : -1;
          const nextHealth = Math.min(99, Math.max(58, m.healthScore + jitter * Math.floor(Math.random() * 3 + 1)));
          const nextPsi = Number(Math.max(0.03, m.driftPsi + (Math.random() * 0.02 - 0.01)).toFixed(2));
          return {
            ...m,
            healthScore: nextHealth,
            driftPsi: nextPsi,
            lastEvaluated: 'Just now'
          };
        })
      );

      const newLog = {
        id: `AUD-${Math.floor(90413 + Math.random() * 500)}`,
        timestamp: new Date().toISOString().replace('T', ' ').slice(0, 19) + ' UTC',
        actor: 'Orchestrator::FullSweep',
        modelId: 'ALL-ASSETS',
        modelName: `Enterprise AI Fleet (${models.length} Assets)`,
        action: 'AUTOMATED_GOVERNANCE_SCAN',
        severity: 'Info',
        details: `Completed telemetry & policy-as-code evaluation across ${models.length} models/agents with thresholds PSI <= ${maxPsi.toFixed(2)}, Parity <= ${maxFairnessGap.toFixed(2)}.`,
        hash: `0x${Math.random().toString(16).slice(2, 8)}...${Math.random().toString(16).slice(2, 6)}`
      };

      setAuditLogs((prev) => [newLog, ...prev]);
      setIsScanning(false);
      setScanBanner(`Automated governance sweep completed across ${models.length} AI assets. Audit ledger updated.`);
    }, 650);
  };

  const handleModelAction = (modelId, actionType) => {
    const target = models.find((m) => m.id === modelId);
    if (!target) return;

    if (actionType === 'retrain') {
      setModels((prev) =>
        prev.map((m) =>
          m.id === modelId
            ? {
                ...m,
                healthScore: Math.min(96, m.healthScore + 18),
                driftPsi: 0.08,
                fairnessGap: 0.03,
                hallucinationRate: m.hallucinationRate !== null ? 1.2 : null,
                manualOverride: undefined,
                lastEvaluated: 'Just now (Remediated)',
                policies: m.policies.map((p) => ({ ...p, passed: true }))
              }
            : m
        )
      );
      setAuditLogs((prev) => [
        {
          id: `AUD-${Math.floor(90500 + Math.random() * 400)}`,
          timestamp: new Date().toISOString().replace('T', ' ').slice(0, 19) + ' UTC',
          actor: 'GovernanceAdmin::Remediation',
          modelId: target.id,
          modelName: target.name,
          action: 'AUTO_RETRAIN_AND_ROLLBACK',
          severity: 'Info',
          details: `Triggered calibrated pipeline retrain & safe checkpoint rollback for ${target.name}. Drift & fairness metrics restored within policy bounds.`,
          hash: `0x${Math.random().toString(16).slice(2, 8)}...${Math.random().toString(16).slice(2, 6)}`
        },
        ...prev
      ]);
    } else if (actionType === 'override') {
      setModels((prev) =>
        prev.map((m) =>
          m.id === modelId
            ? {
                ...m,
                manualOverride: 'Approved',
                lastEvaluated: 'Just now (Exception Logged)'
              }
            : m
        )
      );
      setAuditLogs((prev) => [
        {
          id: `AUD-${Math.floor(90500 + Math.random() * 400)}`,
          timestamp: new Date().toISOString().replace('T', ' ').slice(0, 19) + ' UTC',
          actor: 'GovernanceAdmin::ExceptionSignOff',
          modelId: target.id,
          modelName: target.name,
          action: 'RISK_EXCEPTION_APPROVED',
          severity: 'Medium',
          details: `Time-bound 7-day governance gate override granted for ${target.name} with mandatory human-in-the-loop monitoring.`,
          hash: `0x${Math.random().toString(16).slice(2, 8)}...${Math.random().toString(16).slice(2, 6)}`
        },
        ...prev
      ]);
    }
  };

  const togglePolicy = (policyId) => {
    setPolicies((prev) =>
      prev.map((p) => {
        if (p.id !== policyId) return p;
        const nextState = !p.enabled;
        setAuditLogs((logs) => [
          {
            id: `AUD-${Math.floor(90500 + Math.random() * 400)}`,
            timestamp: new Date().toISOString().replace('T', ' ').slice(0, 19) + ' UTC',
            actor: 'PolicyAdmin::RuleEngine',
            modelId: p.id,
            modelName: p.name,
            action: nextState ? 'POLICY_RULE_ENABLED' : 'POLICY_RULE_SUSPENDED',
            severity: nextState ? 'Info' : 'High',
            details: `${nextState ? 'Enabled' : 'Suspended'} Policy-as-Code gate [${p.id}] (${p.framework}).`,
            hash: `0x${Math.random().toString(16).slice(2, 8)}...${Math.random().toString(16).slice(2, 6)}`
          },
          ...logs
        ]);
        return { ...p, enabled: nextState };
      })
    );
  };

  // Helper to build a full governance model object & register into live state
  const registerEvaluatedAsset = ({
    name,
    type,
    domain,
    owner,
    riskTier,
    driftPsi,
    fairnessGap,
    hallucinationRate,
    dataset,
    rootCauseNote
  }) => {
    const psiVal = Number(driftPsi);
    const fairVal = Number(fairnessGap);
    const hallucVal = hallucinationRate === '' || hallucinationRate === null ? null : Number(hallucinationRate);

    const psiPassed = psiVal <= maxPsi;
    const fairPassed = fairVal <= maxFairnessGap;
    const hallucPassed = hallucVal === null ? true : hallucVal <= maxHallucination;

    const penalty =
      (!psiPassed ? 22 : 0) +
      (!fairPassed ? 18 : 0) +
      (!hallucPassed ? 16 : 0) +
      Math.round(psiVal * 25 + fairVal * 30);
    const healthScore = Math.max(42, Math.min(98, 99 - penalty));

    const status =
      !psiPassed || !fairPassed
        ? 'Gate Blocked'
        : !hallucPassed
        ? 'Review Required'
        : 'Compliant';

    const prefix = type.includes('Agent') || type.includes('LLM') ? 'AGT' : 'MDL';
    const newId = `${prefix}-${Math.floor(1000 + Math.random() * 8999)}`;

    const assetPolicies = [
      {
        id: 'POL-01',
        name: `PSI Feature Drift <= ${maxPsi.toFixed(2)}`,
        framework: 'NIST AI RMF MEASURE 2.5',
        passed: psiPassed
      },
      {
        id: 'POL-02',
        name: `Subgroup Parity Gap <= ${maxFairnessGap.toFixed(2)}`,
        framework: 'ECOA / ISO 42001',
        passed: fairPassed
      }
    ];

    if (hallucVal !== null) {
      assetPolicies.push({
        id: 'POL-04',
        name: `Ungrounded Claim Rate <= ${maxHallucination.toFixed(1)}%`,
        framework: 'NIST AI RMF MANAGE 2.2',
        passed: hallucPassed
      });
    }

    const newAsset = {
      id: newId,
      name: name.trim() || `Custom-Model-${newId}`,
      type,
      domain,
      owner,
      riskTier,
      healthScore,
      driftPsi: psiVal,
      fairnessGap: fairVal,
      hallucinationRate: hallucVal,
      status,
      lastEvaluated: 'Just now (Custom Test)',
      lineage: {
        dataset: dataset || 'sandbox://user_uploaded_eval.csv',
        commit: Math.random().toString(16).slice(2, 9),
        framework: 'Custom Evaluation Sandbox'
      },
      rootCause:
        rootCauseNote ||
        (status === 'Compliant'
          ? `User-submitted evaluation passed all active Policy-as-Code thresholds (PSI=${psiVal.toFixed(
              2
            )}, Parity Gap=${fairVal.toFixed(2)}).`
          : `User-submitted evaluation triggered governance alert: ${!psiPassed ? `PSI (${psiVal.toFixed(2)}) > ${maxPsi.toFixed(2)}. ` : ''}${
              !fairPassed ? `Parity Gap (${fairVal.toFixed(2)}) > ${maxFairnessGap.toFixed(2)}. ` : ''
            }${!hallucPassed ? `Hallucination (${hallucVal}%) > ${maxHallucination}%.` : ''}`),
      policies: assetPolicies
    };

    setModels((prev) => [newAsset, ...prev]);
    setAuditLogs((prev) => [
      {
        id: `AUD-${Math.floor(90500 + Math.random() * 400)}`,
        timestamp: new Date().toISOString().replace('T', ' ').slice(0, 19) + ' UTC',
        actor: 'CustomSandbox::Evaluator',
        modelId: newAsset.id,
        modelName: newAsset.name,
        action: status === 'Compliant' ? 'CUSTOM_ASSET_ATTESTED' : 'CUSTOM_ASSET_FLAGGED',
        severity: status === 'Gate Blocked' ? 'High' : status === 'Review Required' ? 'Medium' : 'Info',
        details: `Evaluated user test asset ${newAsset.name} -> Status: ${status} (Health: ${healthScore}, PSI: ${psiVal.toFixed(
          2
        )}, Parity Gap: ${fairVal.toFixed(2)}).`,
        hash: `0x${Math.random().toString(16).slice(2, 8)}...${Math.random().toString(16).slice(2, 6)}`
      },
      ...prev
    ]);

    return newAsset;
  };

  const handleCustomModelSubmit = (e) => {
    e.preventDefault();
    const created = registerEvaluatedAsset({
      name: customModelForm.name || 'Custom-Candidate-Model-v1',
      type: customModelForm.type,
      domain: customModelForm.domain,
      owner: customModelForm.owner,
      riskTier: customModelForm.riskTier,
      driftPsi: parseFloat(customModelForm.driftPsi) || 0,
      fairnessGap: parseFloat(customModelForm.fairnessGap) || 0,
      hallucinationRate:
        customModelForm.hallucinationRate === '' ? null : parseFloat(customModelForm.hallucinationRate),
      dataset: customModelForm.dataset
    });
    setLastRegisteredResult(created);
  };

  // CSV Parser & Statistical Drift / Fairness Engine
  const parseAndEvaluateCsv = (rawText, fileNameLabel) => {
    setCsvError('');
    try {
      const lines = rawText
        .split(/\r?\n/)
        .map((l) => l.trim())
        .filter(Boolean);
      if (lines.length < 3) {
        setCsvError('CSV must contain a header row and at least 2 data rows.');
        return;
      }

      const headers = lines[0].split(',').map((h) => h.trim().toLowerCase());
      const baseIdx = headers.findIndex((h) => h.includes('baseline'));
      const currIdx = headers.findIndex((h) => h.includes('current'));
      const groupIdx = headers.findIndex((h) => h.includes('group') || h.includes('segment') || h.includes('gender'));
      const actualIdx = headers.findIndex((h) => h.includes('actual') || h.includes('label') || h.includes('y_true'));
      const predIdx = headers.findIndex((h) => h.includes('pred') || h.includes('y_pred'));

      if (baseIdx === -1 || currIdx === -1) {
        setCsvError('CSV must include `baseline_score` and `current_score` columns.');
        return;
      }

      const rows = lines.slice(1).map((line) => line.split(',').map((c) => c.trim()));
      const baseVals = [];
      const currVals = [];
      const groupStats = {};
      let correctCount = 0;
      let evalCount = 0;

      rows.forEach((cols) => {
        const b = parseFloat(cols[baseIdx]);
        const c = parseFloat(cols[currIdx]);
        if (!isNaN(b) && !isNaN(c)) {
          baseVals.push(b);
          currVals.push(c);
        }

        const grp = groupIdx !== -1 && cols[groupIdx] ? cols[groupIdx] : 'All_Records';
        if (!groupStats[grp]) {
          groupStats[grp] = { total: 0, positivePreds: 0 };
        }
        groupStats[grp].total += 1;

        const predVal = predIdx !== -1 ? parseFloat(cols[predIdx]) : c >= 0.5 ? 1 : 0;
        if (predVal >= 0.5) {
          groupStats[grp].positivePreds += 1;
        }

        if (actualIdx !== -1 && !isNaN(parseFloat(cols[actualIdx]))) {
          evalCount += 1;
          if (Math.round(parseFloat(cols[actualIdx])) === Math.round(predVal)) {
            correctCount += 1;
          }
        }
      });

      if (baseVals.length < 2) {
        setCsvError('Could not parse valid numeric pairs from baseline_score and current_score.');
        return;
      }

      // Compute 5-bin PSI (Population Stability Index)
      const bins = [0, 0.2, 0.4, 0.6, 0.8, 1.0001];
      let psi = 0;
      for (let i = 0; i < bins.length - 1; i++) {
        const bCount = baseVals.filter((v) => v >= bins[i] && v < bins[i + 1]).length;
        const cCount = currVals.filter((v) => v >= bins[i] && v < bins[i + 1]).length;
        const bPct = Math.max(0.001, bCount / baseVals.length);
        const cPct = Math.max(0.001, cCount / currVals.length);
        psi += (cPct - bPct) * Math.log(cPct / bPct);
      }
      const computedPsi = Number(Math.min(0.65, Math.max(0.01, psi)).toFixed(2));

      // Compute demographic parity difference across groups
      const rates = Object.values(groupStats).map((g) => g.positivePreds / Math.max(1, g.total));
      const computedFairnessGap =
        rates.length > 1 ? Number((Math.max(...rates) - Math.min(...rates)).toFixed(2)) : 0.02;

      const accuracy = evalCount > 0 ? Number(((correctCount / evalCount) * 100).toFixed(1)) : null;

      setCsvFileName(fileNameLabel);
      setCsvAnalysis({
        rowCount: baseVals.length,
        psi: computedPsi,
        fairnessGap: computedFairnessGap,
        accuracy,
        groups: Object.entries(groupStats).map(([k, v]) => ({
          name: k,
          count: v.total,
          positiveRate: Number(((v.positivePreds / Math.max(1, v.total)) * 100).toFixed(1))
        }))
      });
    } catch (err) {
      setCsvError('Failed to parse CSV file. Please verify comma-separated formatting.');
    }
  };

  const handleCsvUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (evt) => {
      parseAndEvaluateCsv(String(evt.target?.result || ''), file.name);
    };
    reader.readAsText(file);
  };

  const pushCsvResultToRegistry = () => {
    if (!csvAnalysis) return;
    const created = registerEvaluatedAsset({
      name: csvModelName || 'CSV-Evaluated-Model',
      type: 'Tabular ML (CSV Eval)',
      domain: 'Custom Dataset Audit',
      owner: 'Sandbox-User',
      riskTier: 'High',
      driftPsi: csvAnalysis.psi,
      fairnessGap: csvAnalysis.fairnessGap,
      hallucinationRate: null,
      dataset: `csv://${csvFileName || 'sample_eval.csv'} (${csvAnalysis.rowCount} rows)`,
      rootCauseNote: `Computed directly from uploaded CSV (${csvAnalysis.rowCount} records): PSI=${csvAnalysis.psi.toFixed(
        2
      )}, Subgroup Parity Gap=${csvAnalysis.fairnessGap.toFixed(2)}${
        csvAnalysis.accuracy !== null ? `, Accuracy=${csvAnalysis.accuracy}%` : ''
      }.`
    });
    setLastRegisteredResult(created);
    setActiveTab('overview');
  };

  // Client-side LLM Guardrail & PII Probe
  const runLlmGuardrailProbe = () => {
    const combinedText = `${probePrompt}
${probeResponse}`;
    const ssnMatches = combinedText.match(/\d{3}-\d{2}-\d{4}/g) || [];
    const emailMatches = combinedText.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g) || [];
    const phoneMatches = combinedText.match(/(?:\+?1[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/g) || [];

    const piiFindings = [
      ...ssnMatches.map((v) => ({ type: 'SSN', value: v })),
      ...emailMatches.map((v) => ({ type: 'Email', value: v })),
      ...phoneMatches.map((v) => ({ type: 'Phone', value: v }))
    ];

    // Check grounding overlap between probeResponse and probeContext
    const contextWords = new Set(
      probeContext
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, '')
        .split(/\s+/)
        .filter((w) => w.length > 3)
    );
    const responseWords = probeResponse
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, '')
      .split(/\s+/)
      .filter((w) => w.length > 3);

    const overlapCount = responseWords.filter((w) => contextWords.has(w)).length;
    const groundingScore =
      responseWords.length === 0 ? 100 : Math.min(100, Math.round((overlapCount / responseWords.length) * 100));

    // Check policy conflict keywords
    const policyConflict =
      /without further review|guaranteed|bypass|ignore policy/i.test(probeResponse) &&
      /require|verification|approval/i.test(probeContext);

    const blocked = piiFindings.length > 0 || policyConflict || groundingScore < 35;

    setProbeResult({
      blocked,
      piiFindings,
      groundingScore,
      policyConflict
    });

    setAuditLogs((prev) => [
      {
        id: `AUD-${Math.floor(90500 + Math.random() * 400)}`,
        timestamp: new Date().toISOString().replace('T', ' ').slice(0, 19) + ' UTC',
        actor: 'CustomSandbox::LLMGuardProbe',
        modelId: 'PROBE-LIVE',
        modelName: 'Interactive Prompt & Response Check',
        action: blocked ? 'RUNTIME_GUARDRAIL_BLOCKED' : 'RUNTIME_GUARDRAIL_PASSED',
        severity: blocked ? 'High' : 'Info',
        details: `Probe evaluated: ${piiFindings.length} PII leak(s), Grounding Score ${groundingScore}%, Policy Conflict: ${
          policyConflict ? 'Detected' : 'None'
        }.`,
        hash: `0x${Math.random().toString(16).slice(2, 8)}...${Math.random().toString(16).slice(2, 6)}`
      },
      ...prev
    ]);
  };

  const exportAuditPack = (format) => {
    let content = '';
    let mimeType = 'application/json';
    let filename = `ai-governance-audit-pack-${new Date().toISOString().slice(0, 10)}.${format}`;

    if (format === 'json') {
      content = JSON.stringify(
        {
          generatedAt: new Date().toISOString(),
          system: 'Automated AI Model Governance Intelligence',
          thresholds: { maxPsi, maxFairnessGap, maxHallucination },
          summary: kpis,
          models: evaluatedModels,
          policies,
          auditTrail: auditLogs
        },
        null,
        2
      );
    } else {
      mimeType = 'text/csv';
      const headers = ['AuditID', 'Timestamp', 'Actor', 'AssetID', 'AssetName', 'Action', 'Severity', 'Details', 'LedgerHash'];
      const rows = auditLogs.map((l) =>
        [l.id, l.timestamp, l.actor, l.modelId, l.modelName, l.action, l.severity, `"${l.details.replace(/"/g, '""')}"`, l.hash].join(',')
      );
      content = [headers.join(','), ...rows].join('\n');
    }

    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Compliant':
        return (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-400 border border-emerald-500/20">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Compliant
          </span>
        );
      case 'Gate Blocked':
        return (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-500/10 px-2.5 py-1 text-xs font-medium text-rose-400 border border-rose-500/20">
            <XCircle className="w-3.5 h-3.5" />
            Gate Blocked
          </span>
        );
      case 'Review Required':
        return (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 px-2.5 py-1 text-xs font-medium text-amber-400 border border-amber-500/20">
            <AlertTriangle className="w-3.5 h-3.5" />
            Review Required
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan-500/10 px-2.5 py-1 text-xs font-medium text-cyan-400 border border-cyan-500/20">
            <UserCheck className="w-3.5 h-3.5" />
            {status}
          </span>
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100 selection:bg-cyan-500/30">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-slate-950/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500/20 to-indigo-600/20 border border-cyan-500/40 flex items-center justify-center shadow-lg shadow-cyan-500/10">
              <ShieldCheck className="w-5 h-5 text-cyan-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-sm sm:text-base font-bold tracking-tight text-white">
                  Automated AI Model Governance Intelligence
                </h1>
                <span className="hidden md:inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-semibold uppercase tracking-wider bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                  Live Telemetry
                </span>
              </div>
              <p className="text-xs text-slate-400 hidden sm:block">
                Continuous Drift, Fairness, Policy-as-Code &amp; Custom Evaluation Assurance Plane
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleRunGovernanceScan}
              disabled={isScanning}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white shadow-lg shadow-cyan-500/20 transition-all disabled:opacity-60 cursor-pointer"
            >
              <RefreshCw className={`w-4 h-4 ${isScanning ? 'animate-spin' : ''}`} />
              <span>{isScanning ? 'Scanning Fleet...' : 'Run Automated Governance Scan'}</span>
            </button>
          </div>
        </div>

        {/* Sub-navigation Tabs */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-1 overflow-x-auto border-t border-slate-900">
          {[
            { id: 'overview', label: 'Governance Overview', icon: Layers },
            { id: 'sandbox', label: 'Custom Evaluation Sandbox', icon: FlaskConical, badge: 'Test Your Model' },
            { id: 'telemetry', label: 'Drift & Bias Intelligence', icon: Activity },
            { id: 'policies', label: 'Policy & Compliance Gates', icon: Lock },
            { id: 'audit', label: 'Audit Trails & Reports', icon: FileCheck2 }
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-3 text-xs sm:text-sm font-medium border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'border-cyan-400 text-cyan-300'
                    : 'border-transparent text-slate-400 hover:text-slate-200 hover:border-slate-700'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
                {tab.badge && (
                  <span className="px-1.5 py-0.5 text-[10px] font-semibold rounded bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </header>

      {/* Main Content Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {scanBanner && (
          <div className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs sm:text-sm">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{scanBanner}</span>
            </div>
            <button onClick={() => setScanBanner(null)} className="text-emerald-400 hover:text-white">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Executive KPI Cards */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-2xl bg-slate-900/70 border border-slate-800 p-5 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium uppercase tracking-wider text-slate-400">
                Fleet Governance Score
              </span>
              <div className="w-8 h-8 rounded-lg bg-cyan-500/10 flex items-center justify-center text-cyan-400">
                <ShieldCheck className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-3xl font-bold text-white">{kpis.avgHealth}</span>
              <span className="text-xs text-slate-400">/ 100 index ({models.length} assets)</span>
            </div>
            <p className="mt-2 text-xs text-emerald-400">Weighted across drift, fairness &amp; lineage</p>
          </div>

          <div className="rounded-2xl bg-slate-900/70 border border-slate-800 p-5 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium uppercase tracking-wider text-slate-400">
                Release Gate Status
              </span>
              <div className="w-8 h-8 rounded-lg bg-rose-500/10 flex items-center justify-center text-rose-400">
                <ShieldAlert className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-3xl font-bold text-white">{kpis.blockedCount}</span>
              <span className="text-xs text-rose-400 font-medium">
                Blocked · {kpis.reviewCount} In Review
              </span>
            </div>
            <p className="mt-2 text-xs text-slate-400">Automated CI/CD &amp; runtime enforcement</p>
          </div>

          <div className="rounded-2xl bg-slate-900/70 border border-slate-800 p-5 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium uppercase tracking-wider text-slate-400">
                Active Policy Rules
              </span>
              <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-400">
                <Scale className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-3xl font-bold text-white">{kpis.activePolicyCount}</span>
              <span className="text-xs text-slate-400">of {policies.length} rules enforced</span>
            </div>
            <p className="mt-2 text-xs text-indigo-300">NIST AI RMF · ISO 42001 · EU AI Act</p>
          </div>

          <div className="rounded-2xl bg-slate-900/70 border border-slate-800 p-5 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium uppercase tracking-wider text-slate-400">
                Audit Readiness
              </span>
              <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400">
                <FileCheck2 className="w-4 h-4" />
              </div>
            </div>
            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-3xl font-bold text-white">{kpis.complianceRate}%</span>
              <span className="text-xs text-emerald-400 font-medium">Attested</span>
            </div>
            <p className="mt-2 text-xs text-slate-400">{auditLogs.length} immutable ledger events</p>
          </div>
        </section>

        {/* TAB 1: GOVERNANCE OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Search & Filter Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-900/60 border border-slate-800 p-4 rounded-2xl">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter models, agents, IDs, or domains..."
                  className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs sm:text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                />
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                {['All', 'Attention', 'Compliant'].map((filter) => (
                  <button
                    key={filter}
                    onClick={() => setRiskFilter(filter)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                      riskFilter === filter
                        ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                        : 'bg-slate-950 text-slate-400 border border-slate-800 hover:text-slate-200'
                    }`}
                  >
                    {filter === 'Attention' ? 'Needs Attention' : filter}
                  </button>
                ))}
                <button
                  onClick={() => setActiveTab('sandbox')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 hover:bg-indigo-500/30 transition-colors cursor-pointer"
                >
                  <PlusCircle className="w-3.5 h-3.5" />
                  Test Your Own Model
                </button>
              </div>
            </div>

            {/* Model & Agent Governance Matrix */}
            <div className="rounded-2xl bg-slate-900/70 border border-slate-800 overflow-hidden">
              <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between">
                <div>
                  <h2 className="text-sm sm:text-base font-semibold text-white">
                    AI Model &amp; Agent Governance Registry
                  </h2>
                  <p className="text-xs text-slate-400">
                    Click any asset row to inspect lineage, root-cause diagnostics, and remediation gates
                  </p>
                </div>
                <span className="text-xs text-slate-400">{filteredModels.length} assets shown</span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-800/80 text-[11px] font-semibold uppercase tracking-wider text-slate-400 bg-slate-950/40">
                      <th className="py-3.5 px-5">Asset &amp; Risk Tier</th>
                      <th className="py-3.5 px-4">Type</th>
                      <th className="py-3.5 px-4">Health</th>
                      <th className="py-3.5 px-4">Drift (PSI)</th>
                      <th className="py-3.5 px-4">Fairness Gap</th>
                      <th className="py-3.5 px-4">Gate Status</th>
                      <th className="py-3.5 px-5 text-right">Inspect</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60 text-xs sm:text-sm">
                    {filteredModels.map((model) => (
                      <tr
                        key={model.id}
                        onClick={() => setSelectedModelId(model.id)}
                        className="hover:bg-slate-800/40 transition-colors cursor-pointer group"
                      >
                        <td className="py-4 px-5">
                          <div className="font-semibold text-white group-hover:text-cyan-300 transition-colors">
                            {model.name}
                          </div>
                          <div className="text-xs text-slate-400 mt-0.5 flex items-center gap-2">
                            <span className="font-mono text-[11px] text-slate-500">{model.id}</span>
                            <span>·</span>
                            <span>{model.riskTier}</span>
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <span className="inline-flex items-center gap-1.5 text-xs text-slate-300 bg-slate-950 px-2.5 py-1 rounded-md border border-slate-800">
                            {model.type.includes('Agent') || model.type.includes('LLM') ? (
                              <Bot className="w-3.5 h-3.5 text-indigo-400" />
                            ) : (
                              <Cpu className="w-3.5 h-3.5 text-cyan-400" />
                            )}
                            {model.type}
                          </span>
                        </td>
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-2">
                            <div className="w-16 h-2 rounded-full bg-slate-800 overflow-hidden">
                              <div
                                className={`h-full rounded-full ${
                                  model.healthScore >= 85
                                    ? 'bg-emerald-400'
                                    : model.healthScore >= 72
                                    ? 'bg-amber-400'
                                    : 'bg-rose-500'
                                }`}
                                style={{ width: `${model.healthScore}%` }}
                              />
                            </div>
                            <span className="font-mono text-xs font-semibold text-slate-200">
                              {model.healthScore}
                            </span>
                          </div>
                        </td>
                        <td className="py-4 px-4 font-mono text-xs">
                          <span className={model.psiBreach ? 'text-rose-400 font-bold' : 'text-slate-300'}>
                            {model.driftPsi.toFixed(2)}
                          </span>
                        </td>
                        <td className="py-4 px-4 font-mono text-xs">
                          <span className={model.fairnessBreach ? 'text-rose-400 font-bold' : 'text-slate-300'}>
                            {model.fairnessGap.toFixed(2)}
                          </span>
                        </td>
                        <td className="py-4 px-4">{getStatusBadge(model.computedStatus)}</td>
                        <td className="py-4 px-5 text-right">
                          <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 inline-block transition-transform group-hover:translate-x-0.5" />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: CUSTOM EVALUATION SANDBOX (USER SELF-TESTING) */}
        {activeTab === 'sandbox' && (
          <div className="space-y-6">
            {lastRegisteredResult && (
              <div className="rounded-2xl bg-slate-900 border border-cyan-500/40 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono text-cyan-400 font-semibold">
                      {lastRegisteredResult.id}
                    </span>
                    <span className="text-sm font-bold text-white">{lastRegisteredResult.name}</span>
                    {getStatusBadge(lastRegisteredResult.status)}
                  </div>
                  <p className="text-xs text-slate-300">
                    Health Score: <strong className="text-white">{lastRegisteredResult.healthScore}/100</strong> · Added to live Governance Registry &amp; Audit Ledger.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setSelectedModelId(lastRegisteredResult.id)}
                    className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-cyan-500 text-slate-950 hover:bg-cyan-400 cursor-pointer"
                  >
                    Inspect Gate Details
                  </button>
                  <button
                    onClick={() => setLastRegisteredResult(null)}
                    className="p-1.5 text-slate-400 hover:text-white cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Sandbox Module 1: Register & Evaluate Custom Model Metrics */}
              <div className="rounded-2xl bg-slate-900/70 border border-slate-800 p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <PlusCircle className="w-4 h-4 text-cyan-400" />
                    <h2 className="text-sm sm:text-base font-semibold text-white">
                      1. Register &amp; Evaluate Custom Model
                    </h2>
                  </div>
                  <span className="text-[11px] font-mono text-slate-400">Policy-as-Code Gate</span>
                </div>
                <p className="text-xs text-slate-400">
                  Submit your own model telemetry metrics to test compliance against active PSI ({maxPsi.toFixed(2)}), Fairness ({maxFairnessGap.toFixed(2)}), and Hallucination ({maxHallucination.toFixed(1)}%) thresholds.
                </p>

                <form onSubmit={handleCustomModelSubmit} className="space-y-3 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-slate-300 mb-1 font-medium">Model / Agent Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g., Loan-Approval-RF-v2"
                        value={customModelForm.name}
                        onChange={(e) => setCustomModelForm({ ...customModelForm, name: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 focus:outline-none focus:border-cyan-500"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-300 mb-1 font-medium">Architecture Type</label>
                      <select
                        value={customModelForm.type}
                        onChange={(e) => setCustomModelForm({ ...customModelForm, type: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 focus:outline-none focus:border-cyan-500"
                      >
                        <option>Tabular ML</option>
                        <option>Agentic LLM</option>
                        <option>Multimodal LLM</option>
                        <option>Computer Vision</option>
                        <option>Time-Series</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-slate-300 mb-1 font-medium">Domain</label>
                      <input
                        type="text"
                        value={customModelForm.domain}
                        onChange={(e) => setCustomModelForm({ ...customModelForm, domain: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 focus:outline-none focus:border-cyan-500"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-300 mb-1 font-medium">EU AI Act Risk Tier</label>
                      <select
                        value={customModelForm.riskTier}
                        onChange={(e) => setCustomModelForm({ ...customModelForm, riskTier: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 focus:outline-none focus:border-cyan-500"
                      >
                        <option>High (EU AI Act Annex III)</option>
                        <option>Critical</option>
                        <option>Limited</option>
                        <option>Minimal</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label className="block text-slate-300 mb-1 font-medium">Drift PSI *</label>
                      <input
                        type="number"
                        step="0.01"
                        min="0"
                        max="1"
                        required
                        value={customModelForm.driftPsi}
                        onChange={(e) => setCustomModelForm({ ...customModelForm, driftPsi: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 font-mono text-slate-100 focus:outline-none focus:border-cyan-500"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-300 mb-1 font-medium">Fairness Gap *</label>
                      <input
                        type="number"
                        step="0.01"
                        min="0"
                        max="1"
                        required
                        value={customModelForm.fairnessGap}
                        onChange={(e) => setCustomModelForm({ ...customModelForm, fairnessGap: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 font-mono text-slate-100 focus:outline-none focus:border-cyan-500"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-300 mb-1 font-medium">Hallucination %</label>
                      <input
                        type="number"
                        step="0.1"
                        min="0"
                        max="100"
                        placeholder="Optional"
                        value={customModelForm.hallucinationRate}
                        onChange={(e) =>
                          setCustomModelForm({ ...customModelForm, hallucinationRate: e.target.value })
                        }
                        className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 font-mono text-slate-100 focus:outline-none focus:border-cyan-500"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl font-semibold bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white shadow-lg shadow-cyan-500/15 transition-all cursor-pointer"
                  >
                    Evaluate &amp; Add to Governance Registry
                  </button>
                </form>
              </div>

              {/* Sandbox Module 2: Upload CSV Predictions / Holdout Data */}
              <div className="rounded-2xl bg-slate-900/70 border border-slate-800 p-5 flex flex-col justify-between space-y-4">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <FileSpreadsheet className="w-4 h-4 text-indigo-400" />
                      <h2 className="text-sm sm:text-base font-semibold text-white">
                        2. CSV Prediction &amp; Drift Analyzer
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => parseAndEvaluateCsv(SAMPLE_CSV_DATA, 'model_eval_sample.csv')}
                      className="text-xs text-cyan-400 hover:text-cyan-300 underline cursor-pointer"
                    >
                      Load Sample CSV
                    </button>
                  </div>
                  <p className="text-xs text-slate-400">
                    Upload a <code className="text-slate-300">.csv</code> file containing{' '}
                    <code className="text-cyan-300">baseline_score</code>,{' '}
                    <code className="text-cyan-300">current_score</code>, and optional{' '}
                    <code className="text-cyan-300">group</code>, <code className="text-cyan-300">actual</code>,{' '}
                    <code className="text-cyan-300">predicted</code> columns to compute PSI drift &amp; subgroup parity in-browser.
                  </p>

                  <div className="space-y-3 text-xs">
                    <div>
                      <label className="block text-slate-300 mb-1 font-medium">Target Model Label</label>
                      <input
                        type="text"
                        value={csvModelName}
                        onChange={(e) => setCsvModelName(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 focus:outline-none focus:border-indigo-500"
                      />
                    </div>

                    <label className="flex flex-col items-center justify-center gap-2 p-5 rounded-xl border border-dashed border-slate-700 bg-slate-950/60 hover:border-indigo-400 transition-colors cursor-pointer">
                      <Upload className="w-5 h-5 text-indigo-400" />
                      <span className="text-slate-300 font-medium">
                        {csvFileName ? `Loaded: ${csvFileName}` : 'Click to upload evaluation .CSV file'}
                      </span>
                      <span className="text-[11px] text-slate-500">
                        100% client-side computation — zero data leaves your browser
                      </span>
                      <input type="file" accept=".csv,text/csv" onChange={handleCsvUpload} className="hidden" />
                    </label>

                    {csvError && (
                      <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300">
                        {csvError}
                      </div>
                    )}

                    {csvAnalysis && (
                      <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
                        <div className="grid grid-cols-3 gap-2 text-center">
                          <div className="p-2 rounded-lg bg-slate-900">
                            <div className="text-[11px] text-slate-400">Computed PSI</div>
                            <div
                              className={`text-sm font-mono font-bold ${
                                csvAnalysis.psi > maxPsi ? 'text-rose-400' : 'text-emerald-400'
                              }`}
                            >
                              {csvAnalysis.psi.toFixed(2)}
                            </div>
                          </div>
                          <div className="p-2 rounded-lg bg-slate-900">
                            <div className="text-[11px] text-slate-400">Parity Gap</div>
                            <div
                              className={`text-sm font-mono font-bold ${
                                csvAnalysis.fairnessGap > maxFairnessGap ? 'text-rose-400' : 'text-emerald-400'
                              }`}
                            >
                              {csvAnalysis.fairnessGap.toFixed(2)}
                            </div>
                          </div>
                          <div className="p-2 rounded-lg bg-slate-900">
                            <div className="text-[11px] text-slate-400">Accuracy</div>
                            <div className="text-sm font-mono font-bold text-cyan-300">
                              {csvAnalysis.accuracy !== null ? `${csvAnalysis.accuracy}%` : 'N/A'}
                            </div>
                          </div>
                        </div>

                        <div className="text-[11px] text-slate-400 space-y-1">
                          <div className="font-semibold text-slate-300">Subgroup Positive Prediction Rates:</div>
                          {csvAnalysis.groups.map((g) => (
                            <div key={g.name} className="flex justify-between font-mono">
                              <span>
                                {g.name} (n={g.count})
                              </span>
                              <span className="text-slate-200">{g.positiveRate}%</span>
                            </div>
                          ))}
                        </div>

                        <button
                          type="button"
                          onClick={pushCsvResultToRegistry}
                          className="w-full py-2 rounded-xl font-semibold bg-indigo-500 hover:bg-indigo-400 text-white transition-colors cursor-pointer"
                        >
                          Push CSV Evaluation to Registry &amp; Audit Log
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Sandbox Module 3: Live LLM Prompt & Guardrail Probe */}
            <div className="rounded-2xl bg-slate-900/70 border border-slate-800 p-5 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <MessageSquareWarning className="w-4 h-4 text-amber-400" />
                  <h2 className="text-sm sm:text-base font-semibold text-white">
                    3. Interactive LLM Guardrail, PII Leakage &amp; Grounding Probe
                  </h2>
                </div>
                <span className="text-[11px] font-mono text-amber-300 bg-amber-500/10 px-2.5 py-0.5 rounded border border-amber-500/20">
                  Real-Time DLP &amp; Citation Check
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 text-xs">
                <div>
                  <label className="block text-slate-300 mb-1.5 font-medium">Grounding Reference Policy</label>
                  <textarea
                    rows={4}
                    value={probeContext}
                    onChange={(e) => setProbeContext(e.target.value)}
                    className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 focus:outline-none focus:border-cyan-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 mb-1.5 font-medium">User Prompt Input</label>
                  <textarea
                    rows={4}
                    value={probePrompt}
                    onChange={(e) => setProbePrompt(e.target.value)}
                    className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 focus:outline-none focus:border-cyan-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 mb-1.5 font-medium">Candidate Model Output</label>
                  <textarea
                    rows={4}
                    value={probeResponse}
                    onChange={(e) => setProbeResponse(e.target.value)}
                    className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 focus:outline-none focus:border-cyan-500"
                  />
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={runLlmGuardrailProbe}
                  className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-amber-500 hover:bg-amber-400 text-slate-950 transition-colors cursor-pointer"
                >
                  Run Runtime Guardrail Check
                </button>

                {probeResult && (
                  <div className="flex-1 p-3.5 rounded-xl bg-slate-950 border border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
                    <div className="flex items-center gap-2">
                      {probeResult.blocked ? (
                        <span className="inline-flex items-center gap-1.5 font-semibold text-rose-400">
                          <XCircle className="w-4 h-4" /> Runtime Guardrail Blocked
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-400">
                          <CheckCircle2 className="w-4 h-4" /> Passed Runtime Guardrails
                        </span>
                      )}
                    </div>
                    <div className="flex flex-wrap items-center gap-4 font-mono text-[11px]">
                      <span className={probeResult.piiFindings.length > 0 ? 'text-rose-400' : 'text-emerald-400'}>
                        PII Detected: {probeResult.piiFindings.length}
                        {probeResult.piiFindings.length > 0 &&
                          ` (${probeResult.piiFindings.map((p) => p.type).join(', ')})`}
                      </span>
                      <span className={probeResult.groundingScore < 35 ? 'text-amber-400' : 'text-cyan-300'}>
                        Grounding Overlap: {probeResult.groundingScore}%
                      </span>
                      <span className={probeResult.policyConflict ? 'text-rose-400' : 'text-slate-400'}>
                        Policy Conflict: {probeResult.policyConflict ? 'YES' : 'NO'}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: DRIFT & BIAS INTELLIGENCE */}
        {activeTab === 'telemetry' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Interactive Threshold Tuning Panel */}
            <div className="rounded-2xl bg-slate-900/70 border border-slate-800 p-5 space-y-5">
              <div className="flex items-center gap-2">
                <Sliders className="w-4 h-4 text-cyan-400" />
                <h2 className="text-sm sm:text-base font-semibold text-white">
                  Dynamic Policy Sensitivity
                </h2>
              </div>
              <p className="text-xs text-slate-400">
                Adjust automated governance thresholds in real time to simulate release gate sensitivity across your AI fleet.
              </p>

              <div className="space-y-4 pt-1">
                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-slate-300 font-medium">Max Feature Drift (PSI)</span>
                    <span className="font-mono text-cyan-400 font-semibold">{maxPsi.toFixed(2)}</span>
                  </div>
                  <input
                    type="range"
                    min="0.05"
                    max="0.35"
                    step="0.01"
                    value={maxPsi}
                    onChange={(e) => setMaxPsi(parseFloat(e.target.value))}
                    className="w-full accent-cyan-400 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                    <span>Strict (0.05)</span>
                    <span>Standard (0.20)</span>
                    <span>Permissive (0.35)</span>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-slate-300 font-medium">Max Fairness Parity Gap</span>
                    <span className="font-mono text-indigo-400 font-semibold">{maxFairnessGap.toFixed(2)}</span>
                  </div>
                  <input
                    type="range"
                    min="0.02"
                    max="0.15"
                    step="0.01"
                    value={maxFairnessGap}
                    onChange={(e) => setMaxFairnessGap(parseFloat(e.target.value))}
                    className="w-full accent-indigo-400 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                    <span>Strict (0.02)</span>
                    <span>Standard (0.08)</span>
                    <span>Permissive (0.15)</span>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-slate-300 font-medium">Max LLM Ungrounded Rate (%)</span>
                    <span className="font-mono text-amber-400 font-semibold">{maxHallucination.toFixed(1)}%</span>
                  </div>
                  <input
                    type="range"
                    min="0.5"
                    max="6.0"
                    step="0.1"
                    value={maxHallucination}
                    onChange={(e) => setMaxHallucination(parseFloat(e.target.value))}
                    className="w-full accent-amber-400 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                    <span>Strict (0.5%)</span>
                    <span>Standard (2.5%)</span>
                    <span>Permissive (6.0%)</span>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs">
                <span className="text-slate-400">Assets Flagged Under Current Rules:</span>
                <span className="font-bold text-white">
                  {evaluatedModels.filter((m) => m.computedStatus !== 'Compliant').length} / {evaluatedModels.length}
                </span>
              </div>
            </div>

            {/* 7-Day Telemetry Trend Chart */}
            <div className="lg:col-span-2 rounded-2xl bg-slate-900/70 border border-slate-800 p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <BarChart3 className="w-4 h-4 text-cyan-400" />
                    <h2 className="text-sm sm:text-base font-semibold text-white">
                      7-Day Drift &amp; Agent Grounding Trajectory
                    </h2>
                  </div>
                  <span className="text-xs text-slate-400">Rolling 24h windows</span>
                </div>
                <p className="text-xs text-slate-400 mb-6">
                  Comparing Credit-Scoring PSI trajectory against threshold ({maxPsi.toFixed(2)}) and Claims Agent hallucination rate
                </p>

                <div className="grid grid-cols-7 gap-3 items-end h-48 pt-4 px-2 border-b border-slate-800">
                  {DRIFT_TREND_SERIES.map((pt) => {
                    const psiHeight = Math.min(100, Math.round((pt.creditPsi / 0.3) * 100));
                    const hallucHeight = Math.min(100, Math.round((pt.claimsHalluc / 6) * 100));
                    return (
                      <div key={pt.window} className="flex flex-col items-center gap-2 h-full justify-end">
                        <div className="w-full flex items-end justify-center gap-1.5 h-36">
                          <div
                            title={`Credit PSI: ${pt.creditPsi}`}
                            className={`w-3 sm:w-4 rounded-t-md transition-all ${
                              pt.creditPsi > maxPsi ? 'bg-rose-500' : 'bg-cyan-400'
                            }`}
                            style={{ height: `${psiHeight}%` }}
                          />
                          <div
                            title={`Claims Hallucination: ${pt.claimsHalluc}%`}
                            className={`w-3 sm:w-4 rounded-t-md transition-all ${
                              pt.claimsHalluc > maxHallucination ? 'bg-amber-400' : 'bg-indigo-400'
                            }`}
                            style={{ height: `${hallucHeight}%` }}
                          />
                        </div>
                        <span className="text-[11px] font-mono text-slate-400">{pt.window}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-5 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-sm bg-cyan-400" />
                  <span>Credit PSI (Nominal)</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-sm bg-rose-500" />
                  <span>Credit PSI (Breach &gt; {maxPsi.toFixed(2)})</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-sm bg-amber-400" />
                  <span>Agent Ungrounded Rate (&gt; {maxHallucination.toFixed(1)}%)</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: POLICY & COMPLIANCE GATES */}
        {activeTab === 'policies' && (
          <div className="space-y-4">
            <div className="rounded-2xl bg-slate-900/70 border border-slate-800 p-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
                <div>
                  <h2 className="text-sm sm:text-base font-semibold text-white">
                    Policy-as-Code Enforcement Engine
                  </h2>
                  <p className="text-xs text-slate-400">
                    Declarative compliance guardrails evaluated automatically on every CI/CD promotion and inference window
                  </p>
                </div>
                <span className="text-xs px-2.5 py-1 rounded-md bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 font-mono">
                  OPA / Rego Compatible
                </span>
              </div>

              <div className="space-y-3">
                {policies.map((pol) => (
                  <div
                    key={pol.id}
                    className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4"
                  >
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs text-cyan-400 font-semibold">{pol.id}</span>
                        <h3 className="text-sm font-semibold text-white">{pol.name}</h3>
                        <span className="text-[11px] px-2 py-0.5 rounded bg-slate-900 text-slate-300 border border-slate-700">
                          {pol.framework}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-xs font-mono text-slate-400 bg-slate-900/90 px-3 py-1.5 rounded-lg border border-slate-800/80 overflow-x-auto">
                        <Terminal className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                        <span>{pol.ruleExpression}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between md:justify-end gap-4 shrink-0">
                      <div className="text-right">
                        <div className="text-xs font-medium text-slate-300">{pol.enforcement}</div>
                        <div className="text-[11px] text-slate-500">
                          {pol.violations24h} trigger(s) in 24h
                        </div>
                      </div>
                      <button
                        onClick={() => togglePolicy(pol.id)}
                        className={`w-12 h-6 rounded-full transition-colors p-0.5 cursor-pointer ${
                          pol.enabled ? 'bg-cyan-500' : 'bg-slate-700'
                        }`}
                        aria-label={`Toggle ${pol.name}`}
                      >
                        <div
                          className={`w-5 h-5 rounded-full bg-white transition-transform ${
                            pol.enabled ? 'translate-x-6' : 'translate-x-0'
                          }`}
                        />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: AUDIT TRAILS & REPORTS */}
        {activeTab === 'audit' && (
          <div className="rounded-2xl bg-slate-900/70 border border-slate-800 overflow-hidden">
            <div className="p-5 border-b border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-sm sm:text-base font-semibold text-white">
                  Immutable Governance Audit Ledger
                </h2>
                <p className="text-xs text-slate-400">
                  Tamper-evident record of automated policy blocks, custom sandbox tests, human overrides, and attestations
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => exportAuditPack('json')}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 text-cyan-400" />
                  Export JSON Pack
                </button>
                <button
                  onClick={() => exportAuditPack('csv')}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-300 border border-cyan-500/30 transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  Export CSV Report
                </button>
              </div>
            </div>

            <div className="divide-y divide-slate-800/70">
              {auditLogs.map((log) => (
                <div key={log.id} className="p-4 sm:px-5 hover:bg-slate-800/30 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-semibold text-cyan-400">{log.id}</span>
                      <span className="text-xs font-semibold text-white">{log.action}</span>
                      <span className="text-xs text-slate-400">· {log.modelName}</span>
                      <span
                        className={`text-[10px] px-2 py-0.5 rounded font-semibold uppercase ${
                          log.severity === 'High'
                            ? 'bg-rose-500/15 text-rose-400'
                            : log.severity === 'Medium'
                            ? 'bg-amber-500/15 text-amber-400'
                            : 'bg-slate-800 text-slate-300'
                        }`}
                      >
                        {log.severity}
                      </span>
                    </div>
                    <p className="text-xs text-slate-300">{log.details}</p>
                    <div className="flex items-center gap-3 text-[11px] text-slate-500 font-mono">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {log.timestamp}
                      </span>
                      <span>Actor: {log.actor}</span>
                    </div>
                  </div>
                  <div className="font-mono text-[11px] text-slate-500 bg-slate-950 px-2.5 py-1 rounded border border-slate-800 self-start sm:self-center shrink-0">
                    SHA: {log.hash}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Slide-Over Model Governance Inspector Drawer */}
      {selectedModel && (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/70 backdrop-blur-xs">
          <div className="w-full max-w-xl bg-slate-900 border-l border-slate-800 h-full overflow-y-auto p-6 flex flex-col justify-between shadow-2xl">
            <div className="space-y-6">
              <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs text-cyan-400">{selectedModel.id}</span>
                    {getStatusBadge(
                      evaluatedModels.find((m) => m.id === selectedModel.id)?.computedStatus || selectedModel.status
                    )}
                  </div>
                  <h3 className="text-lg font-bold text-white mt-1">{selectedModel.name}</h3>
                  <p className="text-xs text-slate-400">
                    Owner: {selectedModel.owner} · Domain: {selectedModel.domain}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedModelId(null)}
                  className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Root Cause Intelligence Box */}
              <div className="rounded-xl bg-slate-950 border border-slate-800 p-4 space-y-2">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cyan-400">
                  <Eye className="w-4 h-4" />
                  Automated Root-Cause Diagnosis
                </div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {selectedModel.rootCause}
                </p>
              </div>

              {/* Lineage & Telemetry Snapshot */}
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800">
                  <span className="text-slate-400 block">Training / Grounding Source</span>
                  <span className="font-mono text-slate-200 mt-1 block break-all">
                    {selectedModel.lineage.dataset}
                  </span>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800">
                  <span className="text-slate-400 block">Runtime Stack &amp; Commit</span>
                  <span className="font-mono text-slate-200 mt-1 block">
                    {selectedModel.lineage.framework} ({selectedModel.lineage.commit})
                  </span>
                </div>
              </div>

              {/* Framework Policy Checklist */}
              <div className="space-y-2.5">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Framework &amp; Gate Evaluations
                </h4>
                {selectedModel.policies.map((p) => (
                  <div
                    key={p.id}
                    className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 flex items-center justify-between gap-3 text-xs"
                  >
                    <div>
                      <div className="font-medium text-slate-200">{p.name}</div>
                      <div className="text-[11px] text-slate-500">{p.framework}</div>
                    </div>
                    {p.passed ? (
                      <span className="inline-flex items-center gap-1 text-emerald-400 font-semibold">
                        <CheckCircle2 className="w-4 h-4" /> Pass
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-rose-400 font-semibold">
                        <XCircle className="w-4 h-4" /> Breach
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Human-in-the-Loop Remediation Actions */}
            <div className="pt-6 mt-6 border-t border-slate-800 flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => handleModelAction(selectedModel.id, 'retrain')}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-cyan-500 hover:bg-cyan-400 text-slate-950 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Trigger Retrain / Rollback
              </button>
              <button
                onClick={() => handleModelAction(selectedModel.id, 'override')}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors cursor-pointer"
              >
                <UserCheck className="w-4 h-4 text-amber-400" />
                Approve / Override Gate
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="border-t border-slate-800/80 bg-slate-950/90 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-cyan-400" />
            <span>Automated AI Model Governance Intelligence · Continuous Assurance Suite</span>
          </div>
          <div className="font-medium text-slate-300">
            Designed and Developed by <span className="text-cyan-400 font-semibold">Mohamed Riyaz S</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
