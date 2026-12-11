import React, { useState, useEffect } from 'react';
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  Code2,
  Copy,
  Database,
  ExternalLink,
  Eye,
  FileCode2,
  Filter,
  FlaskConical,
  GitBranch,
  Layers,
  LayoutGrid,
  ListChecks,
  Lock,
  Menu,
  MessageSquareQuote,
  Moon,
  Play,
  RefreshCw,
  Search,
  ShieldCheck,
  Sliders,
  Sparkles,
  Sun,
  Terminal,
  TrendingUp,
  Users,
  X,
  Zap,
} from 'lucide-react';

/**
 * ADOPTPULSE UX — B2B SaaS Friction Audit, Usability Lab & Adoption Lift Prototype by Vikash
 * Inspired by Linear, PostHog, and Amplitude.
 */

// ============================================================================
// DATA: TAB 1 — COHORT METRICS & 5-STEP ONBOARDING FUNNEL
// ============================================================================
const COHORT_DATA = {
  'Last 14 Days': {
    label: 'Last 14 Days (Pre-Fix Baseline)',
    badge: 'BASELINE COHORT • N = 2,140',
    isPostRelease: false,
    kpis: [
      {
        title: 'Activation Rate',
        value: '34.2%',
        comparison: 'Target: 65.0% • Post-UX: 67.8%',
        delta: '-30.8 pts vs goal',
        positive: false,
      },
      {
        title: 'Median Time-to-Value',
        value: '14m 10s',
        comparison: 'Post-UX Fix: 3m 20s',
        delta: '+10m 50s friction lag',
        positive: false,
      },
      {
        title: '30-Day Team Retention',
        value: '44.0%',
        comparison: 'Post-UX Lift: +19.0% (63.0%)',
        delta: 'High Day-7 churn',
        positive: false,
      },
      {
        title: 'Weekly Active Teams',
        value: '1,420',
        comparison: 'Post-UX Projected: 2,185',
        delta: '+2.1% WoW',
        positive: true,
      },
    ],
    steps: [
      {
        id: 'step-1',
        stepNum: '01',
        name: 'Account Created',
        pct: 100,
        users: '2,140 teams',
        dropOff: '0.0% drop-off',
        severity: 'healthy',
        eventName: 'auth_workspace_created',
        avgTime: '0m 42s',
        dropReason:
          'SSO (Google / Okta) and magic-link signup convert cleanly with minimal friction.',
        uxFix:
          'Maintain single-screen SSO flow; pre-populate company domain metadata automatically.',
        figmaNode: 'Flow_01 / Auth_SSO_Entry',
      },
      {
        id: 'step-2',
        stepNum: '02',
        name: 'Workspace Configured',
        pct: 82,
        users: '1,755 teams',
        dropOff: '-18.0% drop-off',
        severity: 'warning',
        eventName: 'workspace_profile_submitted',
        avgTime: '1m 55s',
        dropReason:
          '18% stall when asked to manually define data retention policies and billing seats before seeing product value.',
        uxFix:
          'Defer seat billing & retention rules to Settings; apply smart defaults based on company size.',
        figmaNode: 'Flow_01 / Workspace_Defaults',
      },
      {
        id: 'step-3',
        stepNum: '03',
        name: 'API / Data Source Connected',
        pct: 41,
        users: '877 teams',
        dropOff: '-41.0% CRITICAL DROP-OFF',
        severity: 'critical',
        eventName: 'integration_oauth_failed',
        avgTime: '8m 30s',
        dropReason:
          'Legacy 12-field form demands raw IAM Role ARNs, TLS PEM certificates, and VPC CIDR blocks. 68% of non-engineering Ops buyers abandon here.',
        uxFix:
          'Replace 12-field technical form with a 2-step Guided Provider Selector, 1-click OAuth handshake, and live test-payload preview.',
        figmaNode: 'Flow_02 / Guided_Source_OAuth_v2',
      },
      {
        id: 'step-4',
        stepNum: '04',
        name: 'First Workflow Run',
        pct: 36,
        users: '770 teams',
        dropOff: '-5.0% drop-off',
        severity: 'warning',
        eventName: 'workflow_first_execution_completed',
        avgTime: '2m 10s',
        dropReason:
          'Users land on an empty canvas without sample triggers once data syncs.',
        uxFix:
          'Auto-generate 1 pre-configured starter workflow from detected schema fields.',
        figmaNode: 'Flow_03 / Starter_Template_Auto',
      },
      {
        id: 'step-5',
        stepNum: '05',
        name: 'Teammate Invited',
        pct: 24,
        users: '514 teams',
        dropOff: '-12.0% drop-off',
        severity: 'warning',
        eventName: 'team_member_invite_sent',
        avgTime: '0m 53s',
        dropReason:
          'Invite prompt triggers too early before the champion has verified live data.',
        uxFix:
          'Trigger contextual Slack/Email share modal immediately after first successful workflow run.',
        figmaNode: 'Flow_04 / Viral_Loop_Prompt',
      },
    ],
  },
  'Last 30 Days': {
    label: 'Last 30 Days (Rolling Pre-Fix)',
    badge: '30D ROLLING • N = 4,680',
    isPostRelease: false,
    kpis: [
      {
        title: 'Activation Rate',
        value: '35.1%',
        comparison: '34.2% -> 67.8% post-UX release',
        delta: '-29.9 pts vs goal',
        positive: false,
      },
      {
        title: 'Median Time-to-Value',
        value: '13m 45s',
        comparison: 'Reduced to 3m 20s in v2.4',
        delta: 'High setup friction',
        positive: false,
      },
      {
        title: '30-Day Team Retention',
        value: '45.2%',
        comparison: '+19.0% lift in Post-UX cohort',
        delta: 'Baseline retention',
        positive: false,
      },
      {
        title: 'Weekly Active Teams',
        value: '1,490',
        comparison: '2,185 post-UX release',
        delta: '+3.4% MoM',
        positive: true,
      },
    ],
    steps: [
      {
        id: 'step-1',
        stepNum: '01',
        name: 'Account Created',
        pct: 100,
        users: '4,680 teams',
        dropOff: '0.0% drop-off',
        severity: 'healthy',
        eventName: 'auth_workspace_created',
        avgTime: '0m 40s',
        dropReason: 'Strong top-of-funnel signup velocity across organic & product-led channels.',
        uxFix: 'Keep frictionless SSO entry.',
        figmaNode: 'Flow_01 / Auth_SSO_Entry',
      },
      {
        id: 'step-2',
        stepNum: '02',
        name: 'Workspace Configured',
        pct: 84,
        users: '3,931 teams',
        dropOff: '-16.0% drop-off',
        severity: 'warning',
        eventName: 'workspace_profile_submitted',
        avgTime: '1m 48s',
        dropReason: 'Minor hesitation on timezone & compliance region dropdowns.',
        uxFix: 'Auto-detect browser locale and pre-select region.',
        figmaNode: 'Flow_01 / Workspace_Defaults',
      },
      {
        id: 'step-3',
        stepNum: '03',
        name: 'API / Data Source Connected',
        pct: 43,
        users: '2,012 teams',
        dropOff: '-41.0% CRITICAL DROP-OFF',
        severity: 'critical',
        eventName: 'integration_oauth_failed',
        avgTime: '8m 15s',
        dropReason:
          '41% cliff caused by raw credential copy-pasting, opaque SSL errors, and lack of sandbox test payloads.',
        uxFix:
          'Guided 2-step OAuth modal + instant schema validation preview (see Tab 2 Simulator).',
        figmaNode: 'Flow_02 / Guided_Source_OAuth_v2',
      },
      {
        id: 'step-4',
        stepNum: '04',
        name: 'First Workflow Run',
        pct: 37,
        users: '1,731 teams',
        dropOff: '-6.0% drop-off',
        severity: 'warning',
        eventName: 'workflow_first_execution_completed',
        avgTime: '2m 05s',
        dropReason: 'Blank rule builder requires manual JSON path syntax.',
        uxFix: 'Visual pill-based field mapper with live sample row.',
        figmaNode: 'Flow_03 / Starter_Template_Auto',
      },
      {
        id: 'step-5',
        stepNum: '05',
        name: 'Teammate Invited',
        pct: 25,
        users: '1,170 teams',
        dropOff: '-12.0% drop-off',
        severity: 'warning',
        eventName: 'team_member_invite_sent',
        avgTime: '0m 57s',
        dropReason: 'Role permissions table intimidates initial workspace creator.',
        uxFix: '1-click domain auto-join + simplified Editor/Viewer roles.',
        figmaNode: 'Flow_04 / Viral_Loop_Prompt',
      },
    ],
  },
  'Post-UX Release': {
    label: 'Post-UX Release (v2.4 Guided Flow)',
    badge: 'EXPERIMENT WINNER • 98% CONFIDENCE',
    isPostRelease: true,
    kpis: [
      {
        title: 'Activation Rate',
        value: '67.8%',
        comparison: 'Up from 34.2% pre-UX fix',
        delta: '+33.6 pts (+98% lift)',
        positive: true,
      },
      {
        title: 'Median Time-to-Value',
        value: '3m 20s',
        comparison: 'Down from 14m 10s baseline',
        delta: '-76.5% faster TTV',
        positive: true,
      },
      {
        title: '30-Day Team Retention',
        value: '63.0%',
        comparison: 'Up from 44.0% baseline',
        delta: '+19.0 pts lift',
        positive: true,
      },
      {
        title: 'Weekly Active Teams',
        value: '2,185',
        comparison: 'Up from 1,420 baseline',
        delta: '+53.9% WAU growth',
        positive: true,
      },
    ],
    steps: [
      {
        id: 'step-1',
        stepNum: '01',
        name: 'Account Created',
        pct: 100,
        users: '2,410 teams',
        dropOff: '0.0% drop-off',
        severity: 'healthy',
        eventName: 'auth_workspace_created',
        avgTime: '0m 36s',
        dropReason: 'Frictionless entry with domain enrichment.',
        uxFix: 'Shipped & verified in v2.4.',
        figmaNode: 'Flow_01 / Auth_SSO_Entry',
      },
      {
        id: 'step-2',
        stepNum: '02',
        name: 'Workspace Configured',
        pct: 91,
        users: '2,193 teams',
        dropOff: '-9.0% drop-off',
        severity: 'healthy',
        eventName: 'workspace_profile_submitted',
        avgTime: '0m 48s',
        dropReason: 'Smart defaults cut configuration time in half (+9% step lift).',
        uxFix: 'Shipped & verified in v2.4.',
        figmaNode: 'Flow_01 / Workspace_Defaults',
      },
      {
        id: 'step-3',
        stepNum: '03',
        name: 'API / Data Source Connected',
        pct: 79,
        users: '1,904 teams',
        dropOff: '-12.0% drop-off (+38% LIFT)',
        severity: 'improved',
        eventName: 'integration_oauth_succeeded',
        avgTime: '1m 05s',
        dropReason:
          '2-step Guided OAuth + live test payload preview eliminated 71% of prior integration abandonment.',
        uxFix: 'Shipped in v2.4 — inspect live interactive flow in Tab 2.',
        figmaNode: 'Flow_02 / Guided_Source_OAuth_v2',
      },
      {
        id: 'step-4',
        stepNum: '04',
        name: 'First Workflow Run',
        pct: 73,
        users: '1,759 teams',
        dropOff: '-6.0% drop-off',
        severity: 'healthy',
        eventName: 'workflow_first_execution_completed',
        avgTime: '0m 32s',
        dropReason: '1-click starter template runs immediately on connected test payload.',
        uxFix: 'Shipped & verified in v2.4.',
        figmaNode: 'Flow_03 / Starter_Template_Auto',
      },
      {
        id: 'step-5',
        stepNum: '05',
        name: 'Teammate Invited',
        pct: 67.8,
        users: '1,634 teams',
        dropOff: '-5.2% drop-off',
        severity: 'improved',
        eventName: 'team_member_invite_sent',
        avgTime: '0m 19s',
        dropReason:
          'Post-activation "Share Live Dashboard" prompt drove 2.8x higher multi-seat expansion.',
        uxFix: 'Shipped & verified in v2.4.',
        figmaNode: 'Flow_04 / Viral_Loop_Prompt',
      },
    ],
  },
};

// ============================================================================
// DATA: TAB 3 — RANKED FRICTION BACKLOG (IMPACT VS. EFFORT)
// ============================================================================
const FRICTION_BACKLOG = [
  {
    id: 'FRIC-101',
    priority: 'P0',
    score: 96,
    issue: '12-Field Raw Credential Form on Data Source Setup',
    detail:
      'Non-technical RevOps & Product buyers forced to locate IAM Role ARNs, TLS PEM certs, and VPC CIDR blocks during initial onboarding.',
    stage: '03. API / Data Source Connected',
    impactPct: 41,
    effort: '3d Figma / 5d React',
    effortLevel: 'Medium',
    impactLevel: 'High',
    status: 'Shipped & Verified',
    measuredLift: '+38.0% Step Conversion',
    owner: 'Vikash (Product UX)',
  },
  {
    id: 'FRIC-102',
    priority: 'P0',
    score: 91,
    issue: 'Opaque Hex Error Codes Without Inline Field Validation',
    detail:
      'Failed webhook/OAuth handshakes surfaced generic HTTP 422 JSON blobs at the bottom of the scroll container.',
    stage: '03. API / Data Source Connected',
    impactPct: 29,
    effort: '1d Figma / 2d React',
    effortLevel: 'Low',
    impactLevel: 'High',
    status: 'Shipped & Verified',
    measuredLift: '-64% Support Tickets',
    owner: 'Vikash (Product UX)',
  },
  {
    id: 'FRIC-103',
    priority: 'P1',
    score: 84,
    issue: 'Cold-Start Empty Canvas on First Workflow Builder',
    detail:
      'Users who connected a source saw a blank node graph with zero pre-mapped schema fields or starter rules.',
    stage: '04. First Workflow Run',
    impactPct: 22,
    effort: '2d Figma / 3d React',
    effortLevel: 'Low',
    impactLevel: 'High',
    status: 'Shipped & Verified',
    measuredLift: '+19.4% Workflow Activation',
    owner: 'Vikash (Product UX)',
  },
  {
    id: 'FRIC-104',
    priority: 'P1',
    score: 78,
    issue: 'Premature Seat-Billing & RBAC Matrix During Signup',
    detail:
      'Asking trial users to configure granular RBAC permissions before seeing live product telemetry caused 18% early exit.',
    stage: '02. Workspace Configured',
    impactPct: 18,
    effort: '1.5d Figma / 2d React',
    effortLevel: 'Low',
    impactLevel: 'Medium',
    status: 'In Figma Review',
    measuredLift: 'Est. +11% Step-2 Lift',
    owner: 'Vikash (Product UX)',
  },
  {
    id: 'FRIC-105',
    priority: 'P2',
    score: 65,
    issue: 'Uncontextualized Teammate Invite Modal at Step 2',
    detail:
      'Team invite prompt appeared before any dashboard charts existed, resulting in solo trials.',
    stage: '05. Teammate Invited',
    impactPct: 14,
    effort: '1d Figma / 1.5d React',
    effortLevel: 'Low',
    impactLevel: 'Medium',
    status: 'Ready for Sprint',
    measuredLift: 'Est. +15% Multi-Seat Rate',
    owner: 'Vikash (Product UX)',
  },
];

// ============================================================================
// DATA: TAB 4 — USABILITY TESTING & CUSTOMER CALL INSIGHTS (8 US SESSIONS)
// ============================================================================
const USABILITY_SESSIONS = [
  {
    id: 'US-01',
    participant: 'Sarah Jenkins',
    role: 'VP of Ops, Series B SaaS',
    companySize: '180 Employees • San Francisco, CA',
    segment: 'Ops & RevOps',
    cohort: 'Pre-Fix Prototype Test',
    completed: false,
    timeOnTask: '12m 40s (Abandoned)',
    hesitationPoint: '02:14 — Paused 48s staring at "IAM Role ARN & TLS Client Cert" fields',
    quote:
      '“I own our RevOps stack, not AWS IAM policies. The moment I saw raw PEM certificate fields, I closed the tab to file a Jira ticket for DevOps—and never came back.”',
    figmaSolution: '1-Click OAuth Provider Handshake + Managed TLS',
  },
  {
    id: 'US-02',
    participant: 'David Chen',
    role: 'Head of RevOps, Mid-Market Fintech',
    companySize: '310 Employees • New York, NY',
    segment: 'Ops & RevOps',
    cohort: 'Post-Fix v2.4 Validation',
    completed: true,
    timeOnTask: '02m 12s (Completed)',
    hesitationPoint: '01:05 — Briefly verified sample Snowflake row fields before clicking Activate',
    quote:
      '“Seeing the live test-payload preview right after OAuth gave me 100% confidence the right revenue columns were mapping. I didn’t need an engineer at all.”',
    figmaSolution: 'Live Test-Payload Schema Preview Drawer',
  },
  {
    id: 'US-03',
    participant: 'Elena Rostova',
    role: 'Director of Growth, B2B Analytics',
    companySize: '95 Employees • Austin, TX',
    segment: 'Product & Growth',
    cohort: 'Pre-Fix Prototype Test',
    completed: false,
    timeOnTask: '10m 55s (Failed Validation)',
    hesitationPoint: '04:30 — Clicked "Connect" 4 times without realizing error text was below fold',
    quote:
      '“The button just spun and stopped. I had no idea a tiny red error code appeared at the very bottom of the modal telling me my webhook secret format was wrong.”',
    figmaSolution: 'Sticky Inline Validation & Human-Readable Error Copy',
  },
  {
    id: 'US-04',
    participant: 'Marcus Vance',
    role: 'Staff Data Engineer, Series C Cloud',
    companySize: '540 Employees • Seattle, WA',
    segment: 'Engineering & Data',
    cohort: 'Post-Fix v2.4 Validation',
    completed: true,
    timeOnTask: '01m 48s (Completed)',
    hesitationPoint: '00:52 — Inspected read-only OAuth scope badge before authorizing',
    quote:
      '“Cleanest enterprise connector I’ve tested this quarter. Showing read-only scope permissions upfront saved me from digging through security docs.”',
    figmaSolution: 'Scoped Read-Only Security Badge + Instant Sandbox Ping',
  },
  {
    id: 'US-05',
    participant: 'Hannah Abbott',
    role: 'CTO & Co-Founder, Series A DevTools',
    companySize: '42 Employees • Boston, MA',
    segment: 'Engineering & Data',
    cohort: 'Post-Fix v2.4 Validation',
    completed: true,
    timeOnTask: '02m 35s (Completed)',
    hesitationPoint: '01:40 — Tested toggling off PII fields inside the live payload preview',
    quote:
      '“Being able to uncheck PII columns directly inside the onboarding preview before the first sync runs is huge for SOC2 compliance.”',
    figmaSolution: 'Inline Field-Level PII Redaction Toggles',
  },
  {
    id: 'US-06',
    participant: 'Tyler Brooks',
    role: 'Product Ops Lead, Enterprise HR Tech',
    companySize: '420 Employees • Chicago, IL',
    segment: 'Product & Growth',
    cohort: 'Post-Fix v2.4 Validation',
    completed: true,
    timeOnTask: '03m 04s (Completed)',
    hesitationPoint: '02:18 — Clicked "Invite Growth Teammate" immediately after starter workflow ran',
    quote:
      '“Once the starter workflow populated real numbers in under three minutes, I immediately pasted my PM’s email to show them.”',
    figmaSolution: 'Post-Value Contextual Team Share Trigger',
  },
];

// ============================================================================
// DATA: TAB 5 — BI-WEEKLY ADOPTION REPORT & EVENT TRACKING SCHEMA
// ============================================================================
const ADOPTION_COMPARISON = [
  {
    feature: 'Data Source Connected (Core Activation)',
    beforePct: 41,
    afterPct: 79,
    lift: '+38.0%',
  },
  {
    feature: 'End-to-End Workspace Activation',
    beforePct: 34.2,
    afterPct: 67.8,
    lift: '+33.6%',
  },
  {
    feature: 'First Automated Workflow Executed',
    beforePct: 36,
    afterPct: 73,
    lift: '+37.0%',
  },
  {
    feature: 'Multi-User Workspace Collaboration (2+ Seats)',
    beforePct: 24,
    afterPct: 67.8,
    lift: '+43.8%',
  },
  {
    feature: '30-Day Retained Active Workspaces',
    beforePct: 44,
    afterPct: 63,
    lift: '+19.0%',
  },
];

const TRACKING_SCHEMA = [
  {
    event_name: 'onboarding_source_modal_viewed',
    trigger: 'User enters Step 3 Data Source Guided Modal',
    owner: 'Vikash / Growth Eng',
    status: 'Verified in Prod',
    samplePayload: '{ "workspace_id": "ws_98a2", "flow_variant": "guided_v2", "role": "revops" }',
  },
  {
    event_name: 'integration_oauth_initiated',
    trigger: 'User selects provider card & clicks "Connect with OAuth"',
    owner: 'Integrations Squad',
    status: 'Verified in Prod',
    samplePayload: '{ "provider": "snowflake", "auth_method": "oauth2_pkce", "step": 1 }',
  },
  {
    event_name: 'integration_oauth_failed',
    trigger: 'OAuth handshake or credential validation returns non-200',
    owner: 'Integrations Squad',
    status: 'Alert Active',
    samplePayload: '{ "provider": "postgres", "error_code": "SCOPE_DENIED", "inline_shown": true }',
  },
  {
    event_name: 'test_payload_preview_verified',
    trigger: 'Live 5-row sample schema renders & user confirms mapping',
    owner: 'Vikash / Core UX',
    status: 'Verified in Prod',
    samplePayload: '{ "fields_detected": 14, "pii_masked": 2, "latency_ms": 340 }',
  },
  {
    event_name: 'workflow_first_execution_completed',
    trigger: 'Starter workflow processes first live batch without error',
    owner: 'Automation Squad',
    status: 'Verified in Prod',
    samplePayload: '{ "template_id": "rev_alert_v1", "ttv_seconds": 198 }',
  },
  {
    event_name: 'team_member_invite_sent',
    trigger: 'User submits teammate email in post-activation share prompt',
    owner: 'Growth Squad',
    status: 'QA Staging',
    samplePayload: '{ "invite_count": 2, "trigger_surface": "post_workflow_toast" }',
  },
];

// ============================================================================
// COMPONENT: TAB 2 — INTERACTIVE "BEFORE VS. AFTER" UX FIX SIMULATOR
// ============================================================================
function UxFixSimulator({ onOpenFigmaSpecs }) {
  const [mode, setMode] = useState('after'); // 'before' | 'after'

  // "Before" Legacy Form Interactive State
  const [legacySubmitting, setLegacySubmitting] = useState(false);
  const [legacyError, setLegacyError] = useState(false);

  // "After" Redesigned Guided Flow Interactive State
  const [guidedStep, setGuidedStep] = useState(1); // 1 = Provider + OAuth, 2 = Live Payload Preview, 3 = Activated!
  const [selectedProvider, setSelectedProvider] = useState('Snowflake');
  const [oauthLoading, setOauthLoading] = useState(false);
  const [oauthConnected, setOauthConnected] = useState(false);
  const [maskPii, setMaskPii] = useState(true);

  const providers = [
    { name: 'Snowflake', type: 'Cloud Warehouse', latency: '~180ms', badge: 'Most Popular' },
    { name: 'HubSpot CRM', type: 'RevOps & Pipeline', latency: '~120ms', badge: '1-Click OAuth' },
    { name: 'PostgreSQL', type: 'Production DB', latency: '~95ms', badge: 'Read-Only' },
    { name: 'Stripe Billing', type: 'Revenue Telemetry', latency: '~140ms', badge: '1-Click OAuth' },
  ];

  const handleLegacyConnect = (e) => {
    e.preventDefault();
    setLegacySubmitting(true);
    setLegacyError(false);
    setTimeout(() => {
      setLegacySubmitting(false);
      setLegacyError(true);
    }, 550);
  };

  const handleOAuthConnect = () => {
    setOauthLoading(true);
    setTimeout(() => {
      setOauthLoading(false);
      setOauthConnected(true);
      setGuidedStep(2);
    }, 600);
  };

  const resetAfterFlow = () => {
    setGuidedStep(1);
    setOauthConnected(false);
    setOauthLoading(false);
  };

  return (
    <div className="space-y-6">
      {/* Top Simulator Control Header */}
      <div className="flex flex-col justify-between gap-4 rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900 p-5 lg:flex-row lg:items-center">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-md bg-emerald-500/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
              <Sparkles className="h-3 w-3" />
              HERO UX PROTOTYPE
            </span>
            <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
              Step 03 Onboarding Intervention
            </span>
          </div>
          <h2 className="mt-1 text-lg font-semibold tracking-tight text-[#0F172A] dark:text-white">
            Interactive “Before vs. After” Data Source Connection Simulator
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Toggle between the legacy 12-field engineering form and Vikash’s redesigned 2-step guided OAuth modal to test both flows live.
          </p>
        </div>

        {/* Interactive Mode Switcher Pill */}
        <div className="flex flex-col sm:flex-row rounded-xl border border-[#E2E8F0] dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-950 p-1">
          <button
            type="button"
            onClick={() => setMode('before')}
            className={`flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold transition cursor-pointer ${
              mode === 'before'
                ? 'bg-rose-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-[#0F172A] dark:hover:text-white'
            }`}
          >
            <AlertTriangle className="h-3.5 w-3.5" />
            Before: Legacy Complex UI (34% Completion)
          </button>

          <button
            type="button"
            onClick={() => setMode('after')}
            className={`flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold transition cursor-pointer ${
              mode === 'after'
                ? 'bg-[#10B981] text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-[#0F172A] dark:hover:text-white'
            }`}
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            After: Redesigned Guided Flow (68% Completion)
          </button>
        </div>
      </div>

      {/* Main Split Workspace: Left = Interactive Modal Canvas, Right = UX Telemetry & Friction Diagnostics */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left 8 Columns: Realistic B2B SaaS Modal Frame */}
        <div className="lg:col-span-8">
          <div className="rounded-2xl border border-[#E2E8F0] dark:border-slate-800 bg-slate-100/70 dark:bg-slate-950/80 p-4 sm:p-7">
            {/* Simulated Browser / App Modal Container */}
            <div className="mx-auto max-w-2xl overflow-hidden rounded-xl border border-[#E2E8F0] dark:border-slate-700 bg-white dark:bg-slate-900 shadow-lg">
              {mode === 'before' ? (
                /* ==========================================================
                   BEFORE MODE: CLUTTERED 12-FIELD TECHNICAL FORM
                ========================================================== */
                <div>
                  {/* Legacy Modal Top Bar */}
                  <div className="flex items-center justify-between border-b border-[#E2E8F0] dark:border-slate-800 bg-slate-50 dark:bg-slate-900/90 px-5 py-3.5">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-semibold text-[#0F172A] dark:text-white">
                          Configure Ingestion Connector (v1.8 Legacy)
                        </h3>
                        <span className="rounded bg-rose-500/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-rose-600 dark:text-rose-400">
                          41% STEP PASS RATE
                        </span>
                      </div>
                      <p className="mt-0.5 text-[11px] text-slate-500">
                        Provide raw cluster credentials, X.509 certificates, and replication parameters.
                      </p>
                    </div>
                    <span className="font-mono text-[10px] text-slate-400">STEP 3 OF 5</span>
                  </div>

                  {/* Cluttered 12-Field Grid */}
                  <form onSubmit={handleLegacyConnect} className="p-5">
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {[
                        {
                          label: '1. Ingestion Endpoint URI *',
                          placeholder: 'jdbc:snowflake://xy12345.us-east-1...',
                          tag: '-14% drop',
                        },
                        {
                          label: '2. AWS IAM Role ARN *',
                          placeholder: 'arn:aws:iam::89120412:role/ingest-prod',
                          tag: '-28% drop',
                        },
                        {
                          label: '3. VPC Peering CIDR Block *',
                          placeholder: '10.240.0.0/16',
                          tag: null,
                        },
                        {
                          label: '4. HMAC-SHA256 Signing Secret *',
                          placeholder: 'whsec_9a8b7c6d5e4f3a2b1c...',
                          tag: null,
                        },
                        {
                          label: '5. TLS Client Certificate (PEM) *',
                          placeholder: '-----BEGIN CERTIFICATE-----',
                          tag: '-19% drop',
                        },
                        {
                          label: '6. Private Key Passphrase',
                          placeholder: 'Optional PKCS#8 secret',
                          tag: null,
                        },
                        {
                          label: '7. CDC Logical Replication Slot *',
                          placeholder: 'pgoutput_slot_prod_01',
                          tag: null,
                        },
                        {
                          label: '8. Avro Schema Registry URL',
                          placeholder: 'https://schema-reg.internal:8081',
                          tag: null,
                        },
                        {
                          label: '9. KMS Customer Master Key ID',
                          placeholder: 'mrk-4910a8b7c6d5e4f3',
                          tag: null,
                        },
                        {
                          label: '10. Webhook Retry Backoff (ms)',
                          placeholder: '1500',
                          tag: null,
                        },
                        {
                          label: '11. Batch Flush Interval (sec)',
                          placeholder: '60',
                          tag: null,
                        },
                        {
                          label: '12. Custom X-Tenant-Header',
                          placeholder: 'X-Org-Routing-Shard',
                          tag: null,
                        },
                      ].map((field) => (
                        <div key={field.label} className="relative">
                          <div className="flex items-center justify-between">
                            <label className="block font-mono text-[10px] font-medium text-slate-600 dark:text-slate-300">
                              {field.label}
                            </label>
                            {field.tag && (
                              <span className="rounded bg-amber-500/15 px-1.5 py-0.2 font-mono text-[9px] font-semibold text-amber-700 dark:text-amber-400">
                                {field.tag}
                              </span>
                            )}
                          </div>
                          <input
                            type="text"
                            defaultValue=""
                            placeholder={field.placeholder}
                            className="mt-1 w-full rounded border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-2.5 py-1.5 font-mono text-[11px] text-slate-800 dark:text-slate-200 focus:border-rose-500 focus:outline-none"
                          />
                        </div>
                      ))}
                    </div>

                    {/* Confusing Opaque Error Message when user clicks Connect */}
                    {legacyError && (
                      <div className="mt-4 rounded-lg border border-rose-500/40 bg-rose-500/10 p-3 font-mono text-[11px] text-rose-700 dark:text-rose-300">
                        <div className="flex items-center justify-between font-semibold">
                          <span>ERR_SSL_HANDSHAKE_0x8092 (HTTP 422)</span>
                          <span>UNPROCESSABLE_ENTITY</span>
                        </div>
                        <p className="mt-1 text-[10px] opacity-90">
                          ASN.1 structure parse failure on field [5: TLS Client Certificate] or invalid IAM ExternalId trust policy. Consult legacy PDF appendix B.
                        </p>
                      </div>
                    )}

                    {/* Buried Documentation + Legacy Submit Footer */}
                    <div className="mt-5 flex flex-col justify-between gap-3 border-t border-[#E2E8F0] dark:border-slate-800 pt-4 sm:flex-row sm:items-center">
                      <span className="font-mono text-[10px] text-slate-400 underline decoration-dotted">
                        Docs buried: Legacy_Connector_Guide_v1.4.pdf (48 pages)
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setMode('after')}
                          className="rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-3 py-2 text-xs font-medium text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/20 cursor-pointer"
                        >
                          Switch to UX Fix →
                        </button>
                        <button
                          type="submit"
                          className="rounded-lg bg-slate-800 dark:bg-slate-700 px-4 py-2 text-xs font-medium text-white hover:bg-slate-700 cursor-pointer"
                        >
                          {legacySubmitting ? 'Validating Socket...' : 'Connect Data Source'}
                        </button>
                      </div>
                    </div>
                  </form>
                </div>
              ) : (
                /* ==========================================================
                   AFTER MODE: CLEAN 2-STEP GUIDED OAUTH + LIVE PAYLOAD PREVIEW
                ========================================================== */
                <div>
                  {/* Guided Modal Header with Stepper */}
                  <div className="flex flex-col justify-between gap-3 border-b border-[#E2E8F0] dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-900 px-6 py-4 sm:flex-row sm:items-center">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-semibold text-[#0F172A] dark:text-white">
                          Connect Your Data Source
                        </h3>
                        <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                          79% STEP PASS RATE (+38%)
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                        Zero IAM keys or certificates required. Read-only OAuth syncs in 60 seconds.
                      </p>
                    </div>

                    {/* 2-Step Guided Pill Indicator */}
                    <div className="flex items-center gap-1.5 font-mono text-[11px]">
                      <button
                        type="button"
                        onClick={() => setGuidedStep(1)}
                        className={`rounded-md px-2.5 py-1 font-medium cursor-pointer ${
                          guidedStep === 1
                            ? 'bg-[#0F172A] text-white dark:bg-white dark:text-[#0F172A]'
                            : 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                        }`}
                      >
                        1. Choose &amp; OAuth
                      </button>
                      <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
                      <button
                        type="button"
                        onClick={() => oauthConnected && setGuidedStep(2)}
                        className={`rounded-md px-2.5 py-1 font-medium cursor-pointer ${
                          guidedStep >= 2
                            ? 'bg-[#0F172A] text-white dark:bg-white dark:text-[#0F172A]'
                            : 'bg-slate-200/70 dark:bg-slate-800 text-slate-500'
                        }`}
                      >
                        2. Live Payload Preview
                      </button>
                    </div>
                  </div>

                  {/* Guided Step Body */}
                  <div className="p-6">
                    {guidedStep === 1 && (
                      <div className="space-y-5">
                        <div>
                          <label className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                            Step 1 — Select Primary Source
                          </label>
                          <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                            {providers.map((p) => {
                              const active = selectedProvider === p.name;
                              return (
                                <button
                                  key={p.name}
                                  type="button"
                                  onClick={() => setSelectedProvider(p.name)}
                                  className={`flex items-start justify-between rounded-xl border p-3.5 text-left transition cursor-pointer ${
                                    active
                                      ? 'border-[#10B981] bg-emerald-500/[0.06] ring-1 ring-[#10B981]'
                                      : 'border-[#E2E8F0] dark:border-slate-700 hover:border-slate-400'
                                  }`}
                                >
                                  <div>
                                    <div className="flex items-center gap-2">
                                      <Database
                                        className={`h-4 w-4 ${
                                          active ? 'text-[#10B981]' : 'text-slate-400'
                                        }`}
                                      />
                                      <span className="text-sm font-semibold text-[#0F172A] dark:text-white">
                                        {p.name}
                                      </span>
                                    </div>
                                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                                      {p.type} • Avg. ping {p.latency}
                                    </p>
                                  </div>
                                  <span className="rounded bg-slate-100 dark:bg-slate-800 px-2 py-0.5 font-mono text-[10px] text-slate-600 dark:text-slate-300">
                                    {p.badge}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Trust & Read-Only Scope Assurance Box */}
                        <div className="flex items-center justify-between rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-950 p-3.5">
                          <div className="flex items-center gap-2.5">
                            <ShieldCheck className="h-5 w-5 text-[#10B981]" />
                            <div>
                              <p className="text-xs font-semibold text-[#0F172A] dark:text-white">
                                SOC2 Type II • Scoped Read-Only OAuth 2.0
                              </p>
                              <p className="text-[11px] text-slate-500">
                                Automatically provisions TLS 1.3 tunnel—zero manual cert uploads.
                              </p>
                            </div>
                          </div>
                          <span className="hidden sm:inline font-mono text-[10px] text-emerald-600 dark:text-emerald-400">
                            AUTO-TLS READY
                          </span>
                        </div>

                        {/* Primary 1-Click OAuth Action */}
                        <div className="flex items-center justify-between pt-2">
                          <span className="font-mono text-[11px] text-slate-500">
                            Est. completion: <strong>45 seconds</strong>
                          </span>
                          <button
                            type="button"
                            onClick={handleOAuthConnect}
                            disabled={oauthLoading}
                            className="inline-flex items-center gap-2 rounded-lg bg-[#10B981] px-5 py-2.5 text-xs font-semibold text-white shadow-xs transition hover:bg-emerald-600 cursor-pointer"
                          >
                            {oauthLoading ? (
                              <>
                                <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                                Handshaking with {selectedProvider}...
                              </>
                            ) : (
                              <>
                                <Lock className="h-3.5 w-3.5" />
                                Connect {selectedProvider} via 1-Click OAuth
                                <ArrowRight className="h-3.5 w-3.5" />
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    )}

                    {guidedStep === 2 && (
                      <div className="space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2.5">
                          <div className="flex items-center gap-2 text-xs font-medium text-emerald-800 dark:text-emerald-300">
                            <CheckCircle2 className="h-4 w-4 text-[#10B981]" />
                            <span>
                              {selectedProvider} OAuth Authorized • 14 schema fields auto-detected
                            </span>
                          </div>
                          <span className="font-mono text-[10px] text-emerald-700 dark:text-emerald-400">
                            HTTP 200 OK (142ms)
                          </span>
                        </div>

                        {/* Live Test-Payload Preview */}
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-[#0F172A] p-4 text-slate-100">
                          <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
                            <span className="font-mono text-[11px] text-emerald-400">
                              LIVE TEST-PAYLOAD PREVIEW ({selectedProvider.toUpperCase()}_SAMPLE_ROW)
                            </span>
                            <label className="flex items-center gap-1.5 font-mono text-[10px] text-slate-300 cursor-pointer">
                              <input
                                type="checkbox"
                                checked={maskPii}
                                onChange={(e) => setMaskPii(e.target.checked)}
                                className="rounded accent-[#10B981]"
                              />
                              Auto-Mask PII Fields
                            </label>
                          </div>

                          <pre className="mt-3 overflow-x-auto font-mono text-[11px] leading-relaxed text-slate-300">
{`{
  "source": "${selectedProvider.toLowerCase().replace(' ', '_')}",
  "workspace_id": "ws_enterprise_042",
  "account_arr": 84000,
  "buyer_email": "${maskPii ? 's***@acmesaas.io [SHA-256 MASKED]' : 'sarah.jenkins@acmesaas.io'}",
  "onboarding_step": "source_connected",
  "validation_status": "PASSED_SCHEMA_CHECK"
}`}
                          </pre>
                        </div>

                        <div className="flex items-center justify-between pt-2">
                          <button
                            type="button"
                            onClick={resetAfterFlow}
                            className="text-xs font-medium text-slate-500 hover:text-[#0F172A] dark:hover:text-white cursor-pointer"
                          >
                            ← Change Provider
                          </button>
                          <button
                            type="button"
                            onClick={() => setGuidedStep(3)}
                            className="inline-flex items-center gap-2 rounded-lg bg-[#10B981] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-emerald-600 cursor-pointer"
                          >
                            Verify &amp; Activate Pipeline
                            <Check className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    )}

                    {guidedStep === 3 && (
                      <div className="py-4 text-center">
                        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/15 text-[#10B981]">
                          <CheckCircle2 className="h-6 w-6" />
                        </div>
                        <p className="mt-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#10B981]">
                          ACTIVATION COMPLETE • TIME-TO-VALUE: 01M 48S
                        </p>
                        <h4 className="mt-1 text-lg font-semibold text-[#0F172A] dark:text-white">
                          {selectedProvider} is live and streaming telemetry!
                        </h4>
                        <p className="mx-auto mt-1.5 max-w-md text-xs text-slate-500 dark:text-slate-400">
                          Compared to the legacy 12-field form (14m 10s median, 34% completion), this guided flow cut setup friction by 87%.
                        </p>
                        <div className="mt-5 flex justify-center gap-3">
                          <button
                            type="button"
                            onClick={resetAfterFlow}
                            className="rounded-lg border border-[#E2E8F0] dark:border-slate-700 px-4 py-2 text-xs font-medium hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                          >
                            Replay Guided Flow
                          </button>
                          <button
                            type="button"
                            onClick={onOpenFigmaSpecs}
                            className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F172A] dark:bg-white px-4 py-2 text-xs font-semibold text-white dark:text-[#0F172A] cursor-pointer"
                          >
                            <Layers className="h-3.5 w-3.5" />
                            Inspect Figma &amp; React Specs
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right 4 Columns: Live UX Audit Telemetry & Annotations */}
        <div className="space-y-4 lg:col-span-4">
          <div className="rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              UX TELEMETRY COMPARISON
            </p>
            <h3 className="mt-1 text-base font-semibold text-[#0F172A] dark:text-white">
              {mode === 'before' ? 'Legacy Form Friction Audit' : 'Redesigned Flow Impact'}
            </h3>

            <div className="mt-4 space-y-3">
              <div className="flex items-center justify-between rounded-lg bg-[#F8FAFC] dark:bg-slate-950 p-3">
                <span className="text-xs text-slate-600 dark:text-slate-400">Step Completion</span>
                <span
                  className={`font-mono text-sm font-bold ${
                    mode === 'before' ? 'text-rose-600' : 'text-[#10B981]'
                  }`}
                >
                  {mode === 'before' ? '34.2% (Critical)' : '67.8% (+33.6 pts)'}
                </span>
              </div>

              <div className="flex items-center justify-between rounded-lg bg-[#F8FAFC] dark:bg-slate-950 p-3">
                <span className="text-xs text-slate-600 dark:text-slate-400">Cognitive Input Fields</span>
                <span className="font-mono text-sm font-bold text-[#0F172A] dark:text-white">
                  {mode === 'before' ? '12 Raw Fields' : '0 Fields (1-Click OAuth)'}
                </span>
              </div>

              <div className="flex items-center justify-between rounded-lg bg-[#F8FAFC] dark:bg-slate-950 p-3">
                <span className="text-xs text-slate-600 dark:text-slate-400">Avg. Time-to-Value</span>
                <span
                  className={`font-mono text-sm font-bold ${
                    mode === 'before' ? 'text-amber-600' : 'text-[#10B981]'
                  }`}
                >
                  {mode === 'before' ? '14m 10s' : '3m 20s (-76%)'}
                </span>
              </div>
            </div>
          </div>

          {/* Annotated UX Decisions Card */}
          <div className="rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              KEY DESIGN INTERVENTIONS
            </p>
            <ul className="mt-3 space-y-2.5 text-xs text-slate-600 dark:text-slate-300">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#10B981]" />
                <span>
                  <strong>Progressive Disclosure:</strong> Replaced 12 DevOps fields with a 2-step guided OAuth flow.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#10B981]" />
                <span>
                  <strong>Immediate Value Proof:</strong> Added a live 5-row test payload preview with PII masking before activation.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#10B981]" />
                <span>
                  <strong>Inline Error Recovery:</strong> Eliminated opaque hex SSL errors with scoped read-only OAuth tokens.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// COMPONENT: FIGMA & DEV HANDOFF SPECS DRAWER
// ============================================================================
function FigmaDevHandoffDrawer({ isOpen, onClose }) {
  const [copiedId, setCopiedId] = useState(null);

  if (!isOpen) return null;

  const copyText = (id, text) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1600);
  };

  const tokens = [
    { name: 'Canvas Slate', varName: '--bg-slate-50', value: '#F8FAFC' },
    { name: 'Surface Card', varName: '--bg-surface', value: '#FFFFFF' },
    { name: 'Hairline Border', varName: '--border-slate-200', value: '#E2E8F0' },
    { name: 'Navy Ink Primary', varName: '--text-slate-900', value: '#0F172A' },
    { name: 'Adoption Lift Emerald', varName: '--accent-emerald-500', value: '#10B981' },
    { name: 'Friction Warning Amber', varName: '--accent-amber-500', value: '#F59E0B' },
    { name: 'Critical Drop-Off Rose', varName: '--accent-rose-500', value: '#EF4444' },
  ];

  const reactTrackingCode = `// PostHog + React Onboarding Step 3 Instrumentation
export function trackOAuthSuccess(provider: string, durationMs: number) {
  posthog.capture('integration_oauth_succeeded', {
    provider,
    flow_variant: 'guided_oauth_v2',
    ttv_ms: durationMs,
    pii_auto_masked: true,
  });
}`;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/50 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Figma and Dev Handoff Specs"
    >
      <div
        className="flex h-full w-full max-w-lg flex-col overflow-y-auto border-l border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900 text-[#0F172A] dark:text-slate-100 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#E2E8F0] dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 px-6 py-4 backdrop-blur-md">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0F172A] dark:bg-white text-white dark:text-[#0F172A]">
              <Layers className="h-4 w-4" />
            </div>
            <div>
              <h2 className="text-sm font-semibold">Figma &amp; Dev Handoff Specs</h2>
              <p className="font-mono text-[10px] text-slate-500">
                DESIGN TOKENS • COMPONENT SPECS • POSTHOG SDK
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E2E8F0] dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            aria-label="Close Specs Drawer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-6 p-6">
          {/* Figma Frame Reference */}
          <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/[0.06] p-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                FIGMA COMPONENT LIBRARY • v2.4
              </span>
              <span className="rounded bg-emerald-500/20 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-700 dark:text-emerald-300">
                READY FOR DEV
              </span>
            </div>
            <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-300">
              Auto-layout 8px spatial grid, WCAG AA contrast verified across light/dark surfaces, and deterministic state variants for OAuth loading, payload preview, and error states.
            </p>
          </div>

          {/* Semantic Color Tokens */}
          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">
              01 // Semantic Design Tokens
            </h3>
            <div className="mt-2.5 divide-y divide-[#E2E8F0] dark:divide-slate-800 rounded-xl border border-[#E2E8F0] dark:border-slate-800">
              {tokens.map((t) => (
                <div key={t.varName} className="flex items-center justify-between px-3.5 py-2.5">
                  <div className="flex items-center gap-3">
                    <span
                      className="h-6 w-6 rounded-md border border-slate-300 dark:border-slate-600"
                      style={{ backgroundColor: t.value }}
                    />
                    <div>
                      <p className="text-xs font-medium">{t.name}</p>
                      <p className="font-mono text-[10px] text-slate-500">{t.varName}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyText(t.varName, t.value)}
                    className="inline-flex items-center gap-1 rounded border border-[#E2E8F0] dark:border-slate-700 px-2 py-1 font-mono text-[10px] hover:border-slate-400 cursor-pointer"
                  >
                    {copiedId === t.varName ? (
                      <>
                        <Check className="h-3 w-3 text-[#10B981]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3 opacity-60" />
                        <span>{t.value}</span>
                      </>
                    )}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Component Architecture Rules */}
          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">
              02 // Interaction &amp; Accessibility Specs
            </h3>
            <div className="mt-2.5 grid grid-cols-2 gap-2.5">
              {[
                { label: 'Modal Max-Width', value: '672px (max-w-2xl)' },
                { label: 'Base Spacing Unit', value: '4px / 8px Tailwind' },
                { label: 'OAuth Timeout SLA', value: '8,000ms + Retry CTA' },
                { label: 'Keyboard Nav', value: 'Tab + Escape Trap' },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-lg border border-[#E2E8F0] dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-950 p-3"
                >
                  <p className="font-mono text-[10px] text-slate-500">{item.label}</p>
                  <p className="mt-1 font-mono text-xs font-semibold">{item.value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* React + PostHog Handoff Snippet */}
          <div>
            <div className="flex items-center justify-between">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">
                03 // React Telemetry Handoff Snippet
              </h3>
              <button
                type="button"
                onClick={() => copyText('snippet', reactTrackingCode)}
                className="inline-flex items-center gap-1 font-mono text-[10px] text-[#10B981] hover:underline cursor-pointer"
              >
                {copiedId === 'snippet' ? 'Copied Snippet!' : 'Copy TypeScript'}
              </button>
            </div>
            <pre className="mt-2 overflow-x-auto rounded-xl border border-slate-800 bg-[#0F172A] p-3.5 font-mono text-[11px] leading-relaxed text-slate-200">
              {reactTrackingCode}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// MAIN APPLICATION COMPONENT: ADOPTPULSE UX WORKBENCH
// ============================================================================
export default function App() {
  // Theme & Global UI States
  const [darkMode, setDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState('funnel'); // 'funnel' | 'simulator' | 'backlog' | 'usability' | 'report'
  const [handoffOpen, setHandoffOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  // Tab 1: Activation Funnel States
  const [cohort, setCohort] = useState('Last 14 Days');
  const [selectedStepId, setSelectedStepId] = useState('step-3');

  // Tab 3: Ranked Friction Backlog States
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [backlogView, setBacklogView] = useState('table'); // 'table' | 'matrix'

  // Tab 4: Usability Testing Filter State
  const [segmentFilter, setSegmentFilter] = useState('All');

  // Tab 5: Event Schema Search & Copied Payload State
  const [schemaSearch, setSchemaSearch] = useState('');
  const [copiedEvent, setCopiedEvent] = useState(null);
  const [copiedReport, setCopiedReport] = useState(false);

  const currentCohort = COHORT_DATA[cohort];
  const selectedStep =
    currentCohort.steps.find((s) => s.id === selectedStepId) || currentCohort.steps[2];

  // Navigation items for Left Sidebar
  const navItems = [
    {
      id: 'funnel',
      num: '01',
      label: 'Activation Funnel Audit',
      shortLabel: 'Funnel Audit',
      icon: BarChart3,
      badge: '41% Cliff',
    },
    {
      id: 'simulator',
      num: '02',
      label: 'Before vs. After UX Simulator',
      shortLabel: 'UX Simulator',
      icon: Sliders,
      badge: 'Hero',
    },
    {
      id: 'backlog',
      num: '03',
      label: 'Ranked Friction Backlog',
      shortLabel: 'Friction Backlog',
      icon: ListChecks,
      badge: '5 P0–P2',
    },
    {
      id: 'usability',
      num: '04',
      label: 'Usability Lab & Insights',
      shortLabel: 'Usability Lab',
      icon: Users,
      badge: '8 Calls',
    },
    {
      id: 'report',
      num: '05',
      label: 'Bi-Weekly Adoption Report',
      shortLabel: 'Adoption Report',
      icon: FileCode2,
      badge: '98% Sig',
    },
  ];

  // Filtered Friction Backlog
  const filteredBacklog = FRICTION_BACKLOG.filter((item) => {
    const matchPrio = priorityFilter === 'All' || item.priority === priorityFilter;
    const matchStatus = statusFilter === 'All' || item.status === statusFilter;
    return matchPrio && matchStatus;
  });

  // Filtered Usability Sessions
  const filteredSessions =
    segmentFilter === 'All'
      ? USABILITY_SESSIONS
      : USABILITY_SESSIONS.filter((s) => s.segment === segmentFilter);

  // Filtered Tracking Schema
  const filteredSchema = TRACKING_SCHEMA.filter(
    (row) =>
      row.event_name.toLowerCase().includes(schemaSearch.toLowerCase()) ||
      row.trigger.toLowerCase().includes(schemaSearch.toLowerCase()) ||
      row.owner.toLowerCase().includes(schemaSearch.toLowerCase())
  );

  const handleCopyPayload = (eventName, payload) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(payload).catch(() => {});
    }
    setCopiedEvent(eventName);
    setTimeout(() => setCopiedEvent(null), 1600);
  };

  const handleCopyExecutiveReport = () => {
    const summary = `AdoptPulse UX Bi-Weekly Impact Summary (Prepared by Vikash):\n• Activation Rate: 34.2% -> 67.8% (+33.6 pts, 98.4% stat sig)\n• Median Time-to-Value: 14m 10s -> 3m 20s (-76.5%)\n• 30-Day Team Retention: +19.0% lift\n• Primary Fix: Replaced 12-field connector form with 2-step Guided OAuth + Live Payload Preview.`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(summary).catch(() => {});
    }
    setCopiedReport(true);
    setTimeout(() => setCopiedReport(false), 2000);
  };

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] dark:bg-[#0B0F19] dark:text-slate-100 transition-colors duration-200">
        {/* ====================================================================
            TOP EXECUTIVE WORKBENCH BAR
        ==================================================================== */}
        <header className="sticky top-0 z-30 border-b border-[#E2E8F0] dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md">
          <div className="flex h-16 items-center justify-between px-4 sm:px-6">
            {/* Left: Mobile Drawer Button + Brand Identity */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileNavOpen((prev) => !prev)}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E2E8F0] dark:border-slate-700 lg:hidden cursor-pointer"
                aria-label="Toggle Workspace Navigation"
              >
                {mobileNavOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>

              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0F172A] dark:bg-white text-white dark:text-[#0F172A]">
                  <Activity className="h-4 w-4 text-[#10B981]" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold tracking-tight">AdoptPulse UX</span>
                    <span className="hidden sm:inline-flex items-center rounded-md bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                      v2.4 LIVE AUDIT
                    </span>
                  </div>
                  <p className="hidden md:block text-[11px] text-slate-500 dark:text-slate-400">
                    B2B SaaS Friction Audit, Usability Lab &amp; Adoption Lift Prototype by Vikash
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Quick Simulator Jump, Figma Handoff Drawer & Light/Dark Toggle */}
            <div className="flex items-center gap-2 sm:gap-2.5">
              {activeTab !== 'simulator' && (
                <button
                  type="button"
                  onClick={() => setActiveTab('simulator')}
                  className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-[#10B981] px-3 py-1.5 text-xs font-semibold text-white shadow-xs transition hover:bg-emerald-600 cursor-pointer"
                >
                  <Play className="h-3 w-3" />
                  Try UX Fix Simulator
                </button>
              )}

              <button
                type="button"
                onClick={() => setHandoffOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800 px-3 py-1.5 font-mono text-[11px] font-medium transition hover:border-slate-400 cursor-pointer"
              >
                <Layers className="h-3.5 w-3.5 text-[#10B981]" />
                <span className="hidden sm:inline">Figma &amp; Dev Handoff Specs</span>
                <span className="sm:hidden">Specs</span>
              </button>

              <button
                type="button"
                onClick={() => setDarkMode((prev) => !prev)}
                aria-label={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E2E8F0] dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800 transition hover:border-slate-400 cursor-pointer"
              >
                {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {/* Mobile Subtitle Strip */}
          <div className="border-t border-[#E2E8F0] dark:border-slate-800 px-4 py-1.5 text-[11px] text-slate-500 md:hidden">
            B2B SaaS Friction Audit, Usability Lab &amp; Adoption Lift Prototype by Vikash
          </div>
        </header>

        {/* ====================================================================
            MAIN WORKSPACE SHELL: LEFT SIDEBAR + ACTIVE MODULE VIEWPORT
        ==================================================================== */}
        <div className="flex min-h-[calc(100vh-4rem)]">
          {/* Desktop Persistent Left Sidebar Navigation */}
          <aside className="hidden w-68 shrink-0 flex-col justify-between border-r border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900 p-4 lg:flex">
            <div className="space-y-6">
              <div>
                <p className="px-2.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  PRODUCT UX WORKSPACE
                </p>
                <nav className="mt-2 space-y-1">
                  {navItems.map((item) => {
                    const Icon = item.icon;
                    const active = activeTab === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveTab(item.id)}
                        className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-xs font-medium transition cursor-pointer ${
                          active
                            ? 'bg-[#0F172A] text-white dark:bg-white dark:text-[#0F172A] shadow-xs'
                            : 'text-slate-600 dark:text-slate-400 hover:bg-[#F8FAFC] dark:hover:bg-slate-800/70 hover:text-[#0F172A] dark:hover:text-white'
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <Icon
                            className={`h-4 w-4 ${
                              active ? 'text-[#10B981]' : 'text-slate-400'
                            }`}
                          />
                          <span>{item.label}</span>
                        </span>
                        <span
                          className={`rounded px-1.5 py-0.5 font-mono text-[9px] ${
                            active
                              ? 'bg-white/15 text-white dark:bg-slate-900/15 dark:text-[#0F172A]'
                              : item.badge === '41% Cliff'
                              ? 'bg-rose-500/10 text-rose-600 dark:text-rose-400'
                              : item.badge === 'Hero'
                              ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                              : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
                          }`}
                        >
                          {item.badge}
                        </span>
                      </button>
                    );
                  })}
                </nav>
              </div>

              {/* Quick Experiment Status Summary Card in Sidebar */}
              <div className="rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-950 p-3.5">
                <div className="flex items-center justify-between font-mono text-[10px]">
                  <span className="font-semibold text-slate-500">EXPERIMENT #UX-24</span>
                  <span className="text-[#10B981] font-semibold">98% SIG</span>
                </div>
                <p className="mt-1.5 text-xs font-semibold text-[#0F172A] dark:text-white">
                  Guided OAuth Source Flow
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                  Lifted end-to-end workspace activation from <strong>34.2%</strong> to{' '}
                  <strong className="text-[#10B981]">67.8%</strong> across 4,820 B2B trial orgs.
                </p>
              </div>
            </div>

            {/* Sidebar Footer Attribution */}
            <div className="border-t border-[#E2E8F0] dark:border-slate-800 pt-3.5">
              <p className="font-mono text-[10px] text-slate-400">PROTOTYPE AUTHOR</p>
              <p className="mt-0.5 text-xs font-semibold text-[#0F172A] dark:text-white">
                Vikash — Product &amp; UX Systems
              </p>
            </div>
          </aside>

          {/* Mobile Drawer Overlay */}
          {mobileNavOpen && (
            <div
              className="fixed inset-0 z-40 bg-slate-950/50 lg:hidden"
              onClick={() => setMobileNavOpen(false)}
            >
              <div
                className="h-full w-72 bg-white dark:bg-slate-900 p-4 shadow-xl"
                onClick={(e) => e.stopPropagation()}
              >
                <p className="px-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  WORKSPACE MODULES
                </p>
                <nav className="mt-3 space-y-1.5">
                  {navItems.map((item) => {
                    const Icon = item.icon;
                    const active = activeTab === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setActiveTab(item.id);
                          setMobileNavOpen(false);
                        }}
                        className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-xs font-medium ${
                          active
                            ? 'bg-[#0F172A] text-white dark:bg-white dark:text-[#0F172A]'
                            : 'text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <Icon className="h-4 w-4 text-[#10B981]" />
                          {item.label}
                        </span>
                      </button>
                    );
                  })}
                </nav>
              </div>
            </div>
          )}

          {/* Main Content Viewport */}
          <main className="flex-1 overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
            <div className="mx-auto max-w-6xl">
              {/* Mobile Horizontal Tab Scroller */}
              <div className="mb-6 flex gap-1.5 overflow-x-auto pb-1 lg:hidden">
                {navItems.map((item) => {
                  const active = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveTab(item.id)}
                      className={`shrink-0 rounded-lg border px-3 py-1.5 text-xs font-medium ${
                        active
                          ? 'border-[#0F172A] bg-[#0F172A] text-white dark:border-white dark:bg-white dark:text-[#0F172A]'
                          : 'border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {item.num}. {item.shortLabel}
                    </button>
                  );
                })}
              </div>

              {/* ==============================================================
                  TAB 1: ACTIVATION FUNNEL & PRODUCT ANALYTICS AUDIT
              ============================================================== */}
              {activeTab === 'funnel' && (
                <div className="space-y-6">
                  {/* Top Header + Cohort Timeframe Selector */}
                  <div className="flex flex-col justify-between gap-4 rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:flex-row sm:items-center">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#10B981]">
                          01 // PRODUCT ANALYTICS AUDIT
                        </span>
                        <span className="rounded bg-slate-100 dark:bg-slate-800 px-2 py-0.5 font-mono text-[10px] text-slate-600 dark:text-slate-300">
                          {currentCohort.badge}
                        </span>
                      </div>
                      <h1 className="mt-1 text-xl font-bold tracking-tight text-[#0F172A] dark:text-white">
                        B2B Onboarding Activation Funnel &amp; Drop-Off Diagnostics
                      </h1>
                    </div>

                    {/* Cohort Selector Tabs */}
                    <div className="inline-flex rounded-xl border border-[#E2E8F0] dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-950 p-1">
                      {['Last 14 Days', 'Last 30 Days', 'Post-UX Release'].map((tf) => {
                        const active = cohort === tf;
                        return (
                          <button
                            key={tf}
                            type="button"
                            onClick={() => setCohort(tf)}
                            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
                              active
                                ? tf === 'Post-UX Release'
                                  ? 'bg-[#10B981] text-white font-semibold'
                                  : 'bg-[#0F172A] text-white dark:bg-white dark:text-[#0F172A] font-semibold'
                                : 'text-slate-600 dark:text-slate-400 hover:text-[#0F172A] dark:hover:text-white'
                            }`}
                          >
                            {tf}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Top 4 Executive KPI Cards */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {currentCohort.kpis.map((kpi) => (
                      <div
                        key={kpi.title}
                        className="rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900 p-5"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                            {kpi.title}
                          </span>
                          <span
                            className={`rounded-md px-2 py-0.5 font-mono text-[10px] font-semibold ${
                              kpi.positive
                                ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                                : 'bg-amber-500/10 text-amber-700 dark:text-amber-400'
                            }`}
                          >
                            {kpi.delta}
                          </span>
                        </div>
                        <p className="mt-2.5 text-2xl font-bold tracking-tight text-[#0F172A] dark:text-white">
                          {kpi.value}
                        </p>
                        <p className="mt-1 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                          {kpi.comparison}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Interactive 5-Step B2B Onboarding Funnel + Step Diagnostic Inspector */}
                  <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                    {/* Left 7 Columns: 5-Step Interactive Funnel Bars */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900 p-6 lg:col-span-7">
                      <div className="flex items-center justify-between border-b border-[#E2E8F0] dark:border-slate-800 pb-4">
                        <div>
                          <h2 className="text-sm font-semibold text-[#0F172A] dark:text-white">
                            5-Step Workspace Activation Funnel
                          </h2>
                          <p className="text-xs text-slate-500">
                            Click any funnel step to inspect drop-off telemetry, event name, and UX intervention.
                          </p>
                        </div>
                        <span className="font-mono text-[10px] text-slate-400">CLICK STEP TO INSPECT</span>
                      </div>

                      <div className="mt-5 space-y-3.5">
                        {currentCohort.steps.map((step) => {
                          const isSelected = step.id === selectedStep.id;
                          const isCritical = step.severity === 'critical';
                          const isImproved = step.severity === 'improved';

                          return (
                            <button
                              key={step.id}
                              type="button"
                              onClick={() => setSelectedStepId(step.id)}
                              className={`w-full rounded-xl border p-3.5 text-left transition cursor-pointer ${
                                isSelected
                                  ? isCritical
                                    ? 'border-rose-500 bg-rose-500/[0.04] ring-1 ring-rose-500/40'
                                    : 'border-[#0F172A] dark:border-white bg-[#F8FAFC] dark:bg-slate-800/70'
                                  : 'border-[#E2E8F0] dark:border-slate-800 hover:border-slate-400'
                              }`}
                            >
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <div className="flex items-center gap-2.5">
                                  <span className="font-mono text-xs font-bold text-slate-400">
                                    {step.stepNum}
                                  </span>
                                  <span className="text-sm font-semibold text-[#0F172A] dark:text-white">
                                    {step.name}
                                  </span>
                                  {isCritical && (
                                    <span className="inline-flex items-center gap-1 rounded bg-rose-500/15 px-2 py-0.5 font-mono text-[10px] font-bold text-rose-600 dark:text-rose-400">
                                      <AlertTriangle className="h-3 w-3" />
                                      CRITICAL DROP-OFF
                                    </span>
                                  )}
                                  {isImproved && (
                                    <span className="inline-flex items-center gap-1 rounded bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                                      <TrendingUp className="h-3 w-3" />
                                      UX FIX LIFT
                                    </span>
                                  )}
                                </div>

                                <div className="flex items-center gap-3 font-mono text-xs">
                                  <span className="text-slate-500">{step.users}</span>
                                  <span
                                    className={`font-bold ${
                                      isCritical
                                        ? 'text-rose-600'
                                        : isImproved
                                        ? 'text-[#10B981]'
                                        : 'text-[#0F172A] dark:text-white'
                                    }`}
                                  >
                                    {step.pct}%
                                  </span>
                                </div>
                              </div>

                              {/* Horizontal Funnel Conversion Bar */}
                              <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                                <div
                                  style={{ width: `${step.pct}%` }}
                                  className={`h-full rounded-full transition-all duration-500 ${
                                    isCritical
                                      ? 'bg-rose-500'
                                      : step.severity === 'warning'
                                      ? 'bg-amber-500'
                                      : 'bg-[#10B981]'
                                  }`}
                                />
                              </div>

                              <div className="mt-2 flex items-center justify-between font-mono text-[10px] text-slate-500">
                                <span>Event: {step.eventName}</span>
                                <span>
                                  {step.dropOff} • Median {step.avgTime}
                                </span>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Right 5 Columns: Selected Step Telemetry & UX Fix Diagnostic Card */}
                    <div className="flex flex-col justify-between rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900 p-6 lg:col-span-5">
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                            STEP {selectedStep.stepNum} DIAGNOSTIC INSPECTOR
                          </span>
                          <span
                            className={`rounded-md px-2 py-0.5 font-mono text-[10px] font-semibold ${
                              selectedStep.severity === 'critical'
                                ? 'bg-rose-500/15 text-rose-600 dark:text-rose-400'
                                : selectedStep.severity === 'warning'
                                ? 'bg-amber-500/15 text-amber-700 dark:text-amber-400'
                                : 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                            }`}
                          >
                            {selectedStep.dropOff}
                          </span>
                        </div>

                        <h3 className="mt-2 text-lg font-bold text-[#0F172A] dark:text-white">
                          {selectedStep.name}
                        </h3>

                        {/* Event & Figma Metadata Pills */}
                        <div className="mt-3 space-y-2 rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-950 p-3.5 font-mono text-[11px]">
                          <div className="flex items-center justify-between">
                            <span className="text-slate-500">TRACKING EVENT</span>
                            <span className="font-semibold text-rose-600 dark:text-rose-400">
                              {selectedStep.eventName}
                            </span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-slate-500">MEDIAN DWELL TIME</span>
                            <span className="font-semibold">{selectedStep.avgTime}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-slate-500">FIGMA SPEC FRAME</span>
                            <span className="font-semibold text-[#10B981]">
                              {selectedStep.figmaNode}
                            </span>
                          </div>
                        </div>

                        {/* Observed Drop-Off Root Cause */}
                        <div className="mt-5">
                          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                            Observed Friction &amp; Drop-Off Reason
                          </p>
                          <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                            {selectedStep.dropReason}
                          </p>
                        </div>

                        {/* Recommended UX Intervention */}
                        <div className="mt-5 rounded-xl border border-emerald-500/30 bg-emerald-500/[0.06] p-4">
                          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                            Recommended UX Fix
                          </p>
                          <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                            {selectedStep.uxFix}
                          </p>
                        </div>
                      </div>

                      {/* Action CTA jumping straight to Tab 2 Simulator */}
                      <div className="mt-6 border-t border-[#E2E8F0] dark:border-slate-800 pt-4">
                        <button
                          type="button"
                          onClick={() => setActiveTab('simulator')}
                          className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0F172A] dark:bg-white px-4 py-2.5 text-xs font-semibold text-white dark:text-[#0F172A] transition hover:opacity-90 cursor-pointer"
                        >
                          Test Before vs. After UX Fix in Simulator
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ==============================================================
                  TAB 2: INTERACTIVE "BEFORE VS. AFTER" UX FIX SIMULATOR
              ============================================================== */}
              {activeTab === 'simulator' && (
                <UxFixSimulator onOpenFigmaSpecs={() => setHandoffOpen(true)} />
              )}

              {/* ==============================================================
                  TAB 3: RANKED FRICTION BACKLOG (IMPACT VS. EFFORT)
              ============================================================== */}
              {activeTab === 'backlog' && (
                <div className="space-y-6">
                  {/* Header + Filters */}
                  <div className="flex flex-col justify-between gap-4 rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900 p-5 lg:flex-row lg:items-center">
                    <div>
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#10B981]">
                        03 // PRIORITIZATION ENGINE
                      </span>
                      <h1 className="mt-1 text-xl font-bold tracking-tight text-[#0F172A] dark:text-white">
                        Ranked UX Friction Backlog (Impact vs. Effort)
                      </h1>
                      <p className="text-xs text-slate-500">
                        Scored via RICE + Funnel Drop-Off Severity across Figma design and React implementation effort.
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {/* Priority Filter */}
                      <div className="inline-flex rounded-lg border border-[#E2E8F0] dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-950 p-1">
                        {['All', 'P0', 'P1', 'P2'].map((p) => (
                          <button
                            key={p}
                            type="button"
                            onClick={() => setPriorityFilter(p)}
                            className={`rounded-md px-2.5 py-1 font-mono text-xs font-medium cursor-pointer ${
                              priorityFilter === p
                                ? 'bg-[#0F172A] text-white dark:bg-white dark:text-[#0F172A]'
                                : 'text-slate-500 hover:text-[#0F172A] dark:hover:text-white'
                            }`}
                          >
                            {p}
                          </button>
                        ))}
                      </div>

                      {/* View Toggle: Table vs 2x2 Matrix */}
                      <div className="inline-flex rounded-lg border border-[#E2E8F0] dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-950 p-1">
                        <button
                          type="button"
                          onClick={() => setBacklogView('table')}
                          className={`rounded-md px-2.5 py-1 text-xs font-medium cursor-pointer ${
                            backlogView === 'table'
                              ? 'bg-[#10B981] text-white'
                              : 'text-slate-500'
                          }`}
                        >
                          Ranked Table
                        </button>
                        <button
                          type="button"
                          onClick={() => setBacklogView('matrix')}
                          className={`rounded-md px-2.5 py-1 text-xs font-medium cursor-pointer ${
                            backlogView === 'matrix'
                              ? 'bg-[#10B981] text-white'
                              : 'text-slate-500'
                          }`}
                        >
                          Impact/Effort Matrix
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Status Filter Pills */}
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[11px] text-slate-500">STATUS FILTER:</span>
                    {['All', 'Shipped & Verified', 'In Figma Review', 'Ready for Sprint'].map(
                      (st) => (
                        <button
                          key={st}
                          type="button"
                          onClick={() => setStatusFilter(st)}
                          className={`rounded-full border px-3 py-1 text-xs font-medium transition cursor-pointer ${
                            statusFilter === st
                              ? 'border-[#0F172A] bg-[#0F172A] text-white dark:border-white dark:bg-white dark:text-[#0F172A]'
                              : 'border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300'
                          }`}
                        >
                          {st}
                        </button>
                      )
                    )}
                  </div>

                  {backlogView === 'table' ? (
                    /* Ranked Table View */
                    <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900">
                      <table className="w-full min-w-[820px] border-collapse text-left">
                        <thead>
                          <tr className="border-b border-[#E2E8F0] dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-950 font-mono text-[10px] uppercase tracking-wider text-slate-500">
                            <th className="px-4 py-3.5">Priority</th>
                            <th className="px-4 py-3.5">Friction Issue &amp; Root Cause</th>
                            <th className="px-4 py-3.5">Funnel Stage</th>
                            <th className="px-4 py-3.5">User Impact</th>
                            <th className="px-4 py-3.5">Effort (Figma / React)</th>
                            <th className="px-4 py-3.5">Status</th>
                            <th className="px-4 py-3.5">Measured Lift</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E2E8F0] dark:divide-slate-800 text-xs">
                          {filteredBacklog.map((item) => (
                            <tr
                              key={item.id}
                              className="transition hover:bg-[#F8FAFC] dark:hover:bg-slate-800/50"
                            >
                              <td className="px-4 py-4 align-top">
                                <span
                                  className={`inline-flex items-center gap-1 rounded-md px-2 py-1 font-mono text-[11px] font-bold ${
                                    item.priority === 'P0'
                                      ? 'bg-rose-500/15 text-rose-600 dark:text-rose-400'
                                      : item.priority === 'P1'
                                      ? 'bg-amber-500/15 text-amber-700 dark:text-amber-400'
                                      : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                                  }`}
                                >
                                  {item.priority} • {item.score}
                                </span>
                              </td>
                              <td className="max-w-xs px-4 py-4 align-top">
                                <p className="font-semibold text-[#0F172A] dark:text-white">
                                  {item.issue}
                                </p>
                                <p className="mt-1 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                                  {item.detail}
                                </p>
                              </td>
                              <td className="px-4 py-4 align-top font-mono text-[11px] text-slate-600 dark:text-slate-300">
                                {item.stage}
                              </td>
                              <td className="px-4 py-4 align-top">
                                <div className="flex items-center gap-2">
                                  <div className="h-1.5 w-16 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                                    <div
                                      style={{ width: `${item.impactPct * 2}%` }}
                                      className="h-full rounded-full bg-rose-500"
                                    />
                                  </div>
                                  <span className="font-mono text-[11px] font-semibold">
                                    {item.impactPct}%
                                  </span>
                                </div>
                              </td>
                              <td className="px-4 py-4 align-top font-mono text-[11px] text-slate-600 dark:text-slate-300">
                                {item.effort}
                              </td>
                              <td className="px-4 py-4 align-top">
                                <span
                                  className={`inline-flex items-center rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold ${
                                    item.status === 'Shipped & Verified'
                                      ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                                      : item.status === 'In Figma Review'
                                      ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                                      : 'bg-slate-200/80 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                                  }`}
                                >
                                  {item.status}
                                </span>
                              </td>
                              <td className="px-4 py-4 align-top font-mono text-[11px] font-semibold text-[#10B981]">
                                {item.measuredLift}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    /* 2x2 Impact vs. Effort Quadrant View */
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                      <div className="rounded-xl border-2 border-[#10B981]/40 bg-emerald-500/[0.04] p-5">
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-xs font-bold uppercase text-emerald-700 dark:text-emerald-300">
                            QUADRANT 1 • HIGH IMPACT / LOW EFFORT (QUICK WINS)
                          </span>
                          <span className="rounded bg-emerald-500/20 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-700 dark:text-emerald-300">
                            SHIP FIRST
                          </span>
                        </div>
                        <div className="mt-4 space-y-3">
                          {FRICTION_BACKLOG.filter((i) => i.effortLevel === 'Low').map((item) => (
                            <div
                              key={item.id}
                              className="rounded-lg border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5"
                            >
                              <div className="flex items-center justify-between">
                                <span className="font-mono text-[11px] font-bold text-rose-600">
                                  {item.priority} • {item.impactPct}% Impact
                                </span>
                                <span className="font-mono text-[10px] text-[#10B981]">
                                  {item.measuredLift}
                                </span>
                              </div>
                              <p className="mt-1 text-xs font-semibold">{item.issue}</p>
                              <p className="mt-1 font-mono text-[10px] text-slate-500">
                                Effort: {item.effort} • {item.status}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-xs font-bold uppercase text-slate-600 dark:text-slate-300">
                            QUADRANT 2 • HIGH IMPACT / STRATEGIC BETS
                          </span>
                          <span className="rounded bg-slate-100 dark:bg-slate-800 px-2 py-0.5 font-mono text-[10px] font-semibold">
                            CORE ARCHITECTURE
                          </span>
                        </div>
                        <div className="mt-4 space-y-3">
                          {FRICTION_BACKLOG.filter((i) => i.effortLevel !== 'Low').map((item) => (
                            <div
                              key={item.id}
                              className="rounded-lg border border-[#E2E8F0] dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-950 p-3.5"
                            >
                              <div className="flex items-center justify-between">
                                <span className="font-mono text-[11px] font-bold text-rose-600">
                                  {item.priority} • {item.impactPct}% Impact
                                </span>
                                <span className="font-mono text-[10px] text-[#10B981]">
                                  {item.measuredLift}
                                </span>
                              </div>
                              <p className="mt-1 text-xs font-semibold">{item.issue}</p>
                              <p className="mt-1 font-mono text-[10px] text-slate-500">
                                Effort: {item.effort} • {item.status}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* ==============================================================
                  TAB 4: USABILITY TESTING & CUSTOMER CALL INSIGHTS
              ============================================================== */}
              {activeTab === 'usability' && (
                <div className="space-y-6">
                  {/* Header + Segment Filter */}
                  <div className="flex flex-col justify-between gap-4 rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:flex-row sm:items-center">
                    <div>
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#10B981]">
                        04 // QUALITATIVE USABILITY LAB
                      </span>
                      <h1 className="mt-1 text-xl font-bold tracking-tight text-[#0F172A] dark:text-white">
                        Moderated US Customer Usability Sessions (n = 8)
                      </h1>
                      <p className="text-xs text-slate-500">
                        45-minute live task-completion benchmarks comparing legacy vs. guided onboarding across US SaaS buyers.
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {['All', 'Ops & RevOps', 'Engineering & Data', 'Product & Growth'].map(
                        (seg) => (
                          <button
                            key={seg}
                            type="button"
                            onClick={() => setSegmentFilter(seg)}
                            className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
                              segmentFilter === seg
                                ? 'border-[#0F172A] bg-[#0F172A] text-white dark:border-white dark:bg-white dark:text-[#0F172A]'
                                : 'border-[#E2E8F0] dark:border-slate-700 text-slate-600 dark:text-slate-300'
                            }`}
                          >
                            {seg}
                          </button>
                        )
                      )}
                    </div>
                  </div>

                  {/* Usability Lab Executive Metric Strip */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
                      <p className="font-mono text-[11px] uppercase text-slate-500">
                        TASK SUCCESS RATE
                      </p>
                      <div className="mt-2 flex items-baseline gap-2.5">
                        <span className="text-2xl font-bold text-[#10B981]">48% → 92%</span>
                        <span className="rounded bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                          +44 PTS LIFT
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-slate-500">
                        Unassisted data source connection &amp; first workflow run
                      </p>
                    </div>

                    <div className="rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
                      <p className="font-mono text-[11px] uppercase text-slate-500">
                        AVERAGE TIME-ON-TASK
                      </p>
                      <div className="mt-2 flex items-baseline gap-2.5">
                        <span className="text-2xl font-bold text-[#0F172A] dark:text-white">
                          11m 45s → 2m 50s
                        </span>
                        <span className="rounded bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                          -76% FASTER
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-slate-500">
                        Zero external documentation lookups required in v2.4
                      </p>
                    </div>

                    <div className="rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
                      <p className="font-mono text-[11px] uppercase text-slate-500">
                        SYSTEM USABILITY SCALE (SUS)
                      </p>
                      <div className="mt-2 flex items-baseline gap-2.5">
                        <span className="text-2xl font-bold text-[#0F172A] dark:text-white">
                          51 → 84 / 100
                        </span>
                        <span className="rounded bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
                          GRADE A
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-slate-500">
                        8 moderated sessions across Series A–C US SaaS teams
                      </p>
                    </div>
                  </div>

                  {/* Interactive Session Cards Grid */}
                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    {filteredSessions.map((session) => (
                      <div
                        key={session.id}
                        className="flex flex-col justify-between rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900 p-5"
                      >
                        <div>
                          {/* Top Participant Header */}
                          <div className="flex items-start justify-between gap-2 border-b border-[#E2E8F0] dark:border-slate-800 pb-3.5">
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="font-mono text-[10px] font-bold text-slate-400">
                                  {session.id}
                                </span>
                                <h3 className="text-sm font-bold text-[#0F172A] dark:text-white">
                                  {session.role}
                                </h3>
                              </div>
                              <p className="mt-0.5 text-[11px] text-slate-500">
                                {session.participant} • {session.companySize}
                              </p>
                            </div>

                            <span
                              className={`shrink-0 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold ${
                                session.completed
                                  ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                                  : 'bg-rose-500/15 text-rose-600 dark:text-rose-400'
                              }`}
                            >
                              {session.timeOnTask}
                            </span>
                          </div>

                          {/* Observed Hesitation Point */}
                          <div className="mt-3.5 rounded-lg bg-[#F8FAFC] dark:bg-slate-950 p-3">
                            <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                              Observed Hesitation Point
                            </p>
                            <p className="mt-1 text-xs text-slate-700 dark:text-slate-300">
                              {session.hesitationPoint}
                            </p>
                          </div>

                          {/* Direct Verbatim Customer Quote */}
                          <blockquote className="mt-3.5 border-l-2 border-[#0F172A] dark:border-slate-500 pl-3 text-xs italic leading-relaxed text-slate-600 dark:text-slate-300">
                            {session.quote}
                          </blockquote>
                        </div>

                        {/* Linked Figma Solution Action */}
                        <div className="mt-4 flex items-center justify-between border-t border-[#E2E8F0] dark:border-slate-800 pt-3">
                          <span className="font-mono text-[10px] text-slate-500">
                            Figma Fix: <strong className="text-[#0F172A] dark:text-white">{session.figmaSolution}</strong>
                          </span>
                          <button
                            type="button"
                            onClick={() => setActiveTab('simulator')}
                            className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[#10B981] hover:underline cursor-pointer"
                          >
                            View Fix
                            <ArrowUpRight className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* ==============================================================
                  TAB 5: BI-WEEKLY ADOPTION REPORT & TRACKING PLAN
              ============================================================== */}
              {activeTab === 'report' && (
                <div className="space-y-6">
                  {/* Executive Stakeholder Report Header */}
                  <div className="flex flex-col justify-between gap-4 rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900 p-6 lg:flex-row lg:items-center">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#10B981]">
                          05 // EXECUTIVE STAKEHOLDER READOUT
                        </span>
                        {/* A/B Experiment Confidence Badge */}
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-3 py-0.5 font-mono text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                          <FlaskConical className="h-3 w-3" />
                          98% Statistical Significance (p = 0.008)
                        </span>
                      </div>
                      <h1 className="mt-1.5 text-xl font-bold tracking-tight text-[#0F172A] dark:text-white">
                        Bi-Weekly Product Adoption Report &amp; Event Tracking Schema
                      </h1>
                      <p className="text-xs text-slate-500">
                        Sprint 14 Readout • Sample Size: 4,820 B2B Workspaces (50/50 Randomized Holdout) • Prepared by Vikash
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={handleCopyExecutiveReport}
                      className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0F172A] dark:bg-white px-4 py-2.5 text-xs font-semibold text-white dark:text-[#0F172A] transition hover:opacity-90 cursor-pointer"
                    >
                      {copiedReport ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#10B981]" />
                          Copied Executive Summary!
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Copy Slack / Notion Readout
                        </>
                      )}
                    </button>
                  </div>

                  {/* Before-vs-After Feature Adoption Bars */}
                  <div className="rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
                    <div className="flex flex-col justify-between gap-2 border-b border-[#E2E8F0] dark:border-slate-800 pb-4 sm:flex-row sm:items-center">
                      <div>
                        <h2 className="text-sm font-semibold text-[#0F172A] dark:text-white">
                          Before vs. After Feature Adoption Lift (14-Day Cohort Comparison)
                        </h2>
                        <p className="text-xs text-slate-500">
                          Measured across core activation and expansion milestones post-v2.4 Guided OAuth launch.
                        </p>
                      </div>
                      <div className="flex items-center gap-4 font-mono text-[11px]">
                        <span className="flex items-center gap-1.5 text-slate-500">
                          <span className="h-2.5 w-2.5 rounded-xs bg-slate-300 dark:bg-slate-600" />
                          Before (Control)
                        </span>
                        <span className="flex items-center gap-1.5 font-semibold text-[#10B981]">
                          <span className="h-2.5 w-2.5 rounded-xs bg-[#10B981]" />
                          After (UX Release)
                        </span>
                      </div>
                    </div>

                    <div className="mt-5 space-y-5">
                      {ADOPTION_COMPARISON.map((row) => (
                        <div key={row.feature} className="space-y-1.5">
                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                            <span className="font-semibold text-[#0F172A] dark:text-white">
                              {row.feature}
                            </span>
                            <div className="flex items-center gap-3 font-mono">
                              <span className="text-slate-500">Before: {row.beforePct}%</span>
                              <span className="font-bold text-[#0F172A] dark:text-white">
                                After: {row.afterPct}%
                              </span>
                              <span className="rounded bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                                {row.lift}
                              </span>
                            </div>
                          </div>

                          {/* Dual Comparative Progress Bars */}
                          <div className="space-y-1">
                            <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                              <div
                                style={{ width: `${row.beforePct}%` }}
                                className="h-full rounded-full bg-slate-400/70 dark:bg-slate-600"
                              />
                            </div>
                            <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                              <div
                                style={{ width: `${row.afterPct}%` }}
                                className="h-full rounded-full bg-[#10B981]"
                              />
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Event Tracking Schema Table */}
                  <div className="rounded-xl border border-[#E2E8F0] dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
                    <div className="flex flex-col justify-between gap-3 border-b border-[#E2E8F0] dark:border-slate-800 pb-4 sm:flex-row sm:items-center">
                      <div>
                        <h2 className="text-sm font-semibold text-[#0F172A] dark:text-white">
                          Product Analytics Event Tracking Plan
                        </h2>
                        <p className="text-xs text-slate-500">
                          Governed Segment / PostHog event taxonomy verifying every UX step transition.
                        </p>
                      </div>

                      <div className="relative w-full sm:w-64">
                        <Search className="pointer-events-none absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
                        <input
                          type="text"
                          placeholder="Filter event_name or owner..."
                          value={schemaSearch}
                          onChange={(e) => setSchemaSearch(e.target.value)}
                          className="w-full rounded-lg border border-[#E2E8F0] dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-950 py-1.5 pl-8 pr-3 font-mono text-xs outline-none focus:border-[#10B981]"
                        />
                      </div>
                    </div>

                    <div className="mt-4 overflow-x-auto">
                      <table className="w-full min-w-[760px] border-collapse text-left">
                        <thead>
                          <tr className="border-b border-[#E2E8F0] dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-950 font-mono text-[10px] uppercase tracking-wider text-slate-500">
                            <th className="px-4 py-3">event_name</th>
                            <th className="px-4 py-3">trigger</th>
                            <th className="px-4 py-3">owner</th>
                            <th className="px-4 py-3">status</th>
                            <th className="px-4 py-3 text-right">payload</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E2E8F0] dark:divide-slate-800 text-xs">
                          {filteredSchema.map((row) => (
                            <tr
                              key={row.event_name}
                              className="transition hover:bg-[#F8FAFC] dark:hover:bg-slate-800/50"
                            >
                              <td className="px-4 py-3.5 font-mono text-[11px] font-semibold text-[#0F172A] dark:text-emerald-300">
                                {row.event_name}
                              </td>
                              <td className="px-4 py-3.5 text-slate-600 dark:text-slate-300">
                                {row.trigger}
                              </td>
                              <td className="px-4 py-3.5 font-mono text-[11px] text-slate-500">
                                {row.owner}
                              </td>
                              <td className="px-4 py-3.5">
                                <span
                                  className={`inline-flex rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold ${
                                    row.status === 'Verified in Prod'
                                      ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                                      : row.status === 'Alert Active'
                                      ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                                      : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                                  }`}
                                >
                                  {row.status}
                                </span>
                              </td>
                              <td className="px-4 py-3.5 text-right">
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleCopyPayload(row.event_name, row.samplePayload)
                                  }
                                  className="inline-flex items-center gap-1 rounded border border-[#E2E8F0] dark:border-slate-700 px-2 py-1 font-mono text-[10px] hover:border-slate-400 cursor-pointer"
                                >
                                  {copiedEvent === row.event_name ? (
                                    <>
                                      <Check className="h-3 w-3 text-[#10B981]" />
                                      <span>Copied JSON</span>
                                    </>
                                  ) : (
                                    <>
                                      <Code2 className="h-3 w-3 opacity-60" />
                                      <span>Copy JSON</span>
                                    </>
                                  )}
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </main>
        </div>

        {/* ====================================================================
            FIGMA & DEV HANDOFF SPECS DRAWER
        ==================================================================== */}
        <FigmaDevHandoffDrawer isOpen={handoffOpen} onClose={() => setHandoffOpen(false)} />
      </div>
    </div>
  );
}